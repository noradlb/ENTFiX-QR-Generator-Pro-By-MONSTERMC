/* ===================================
   ENTFiX QR Generator Pro - Content Types
   =================================== */

/* ---------- Helpers ---------- */

// Escape for WIFI: strings (\ ; , : " must be escaped)
function escapeWifi(value) {
  return String(value).replace(/([\\;,:"])/g, '\\$1');
}

// Escape for vCard / iCalendar text values
function escapeVText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

// Join preview lines and drop empty ones
function previewLines(lines) {
  return lines.filter(line => line !== null && line !== undefined && String(line).trim() !== '').join('\n');
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function getChecked(id) {
  const el = document.getElementById(id);
  return el ? el.checked : false;
}

// GSM-7 basic charset (SMS); anything else (e.g. Arabic) uses UCS-2
const GSM7_REGEX = /^[@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&'()*+,\-./0-9:;<=>?¡A-ZÄÖÑÜ§¿a-zäöñüà^{}\\\[~\]|€]*$/;

/* ---------- Content Types ---------- */

class QRContentTypes {
  constructor() {
    this.currentType = 'url';
  }

  init() {
    // Content type buttons
    document.querySelectorAll('.content-type-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchContentType(e.currentTarget.dataset.type);
      });
    });

    // SMS counter
    const smsMessage = document.getElementById('sms-message');
    if (smsMessage) {
      smsMessage.addEventListener('input', () => this.updateSMSCounter());
      this.updateSMSCounter();
    }

    // Calendar all-day toggle
    const calendarAllDay = document.getElementById('calendar-allday');
    if (calendarAllDay) {
      calendarAllDay.addEventListener('change', () => this.handleAllDayEvent());
    }

    // App store placeholders
    const appStore = document.getElementById('app-store');
    if (appStore) {
      appStore.addEventListener('change', () => this.updateAppStorePlaceholder());
    }

    // WiFi: disable password when no security
    const wifiSecurity = document.getElementById('wifi-security');
    if (wifiSecurity) {
      wifiSecurity.addEventListener('change', () => this.updateWifiPasswordState());
      this.updateWifiPasswordState();
    }

    // Password show/hide buttons
    document.querySelectorAll('[data-toggle-password]').forEach(btn => {
      btn.addEventListener('click', () => togglePassword(btn.dataset.togglePassword, btn));
    });

    // Current location button
    const locBtn = document.getElementById('get-location-btn');
    if (locBtn) {
      locBtn.addEventListener('click', getCurrentLocation);
    }
  }

  switchContentType(type) {
    if (!type) return;

    document.querySelectorAll('.content-type-btn').forEach(btn => {
      const isActive = btn.dataset.type === type;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('.content-form').forEach(form => {
      form.classList.toggle('active', form.id === `${type}-form`);
    });

    this.currentType = type;

    if (window.qrGenerator) {
      window.qrGenerator.generateQR();
    }
  }

  getCurrentContent() {
    switch (this.currentType) {
      case 'url':      return this.getURLContent();
      case 'whatsapp': return this.getWhatsAppContent();
      case 'wifi':     return this.getWiFiContent();
      case 'contact':  return this.getContactContent();
      case 'sms':      return this.getSMSContent();
      case 'email':    return this.getEmailContent();
      case 'location': return this.getLocationContent();
      case 'app':      return this.getAppContent();
      case 'calendar': return this.getCalendarContent();
      default:         return { data: '', preview: 'نوع محتوى غير معروف' };
    }
  }

  /* ----- URL ----- */
  getURLContent() {
    const raw = getVal('url-input').trim();
    if (!raw) {
      return { data: '', preview: 'يرجى إدخال رابط' };
    }

    // Add https:// only if no scheme exists (http:, https:, ftp:, etc.)
    const formattedURL = /^[a-z][a-z0-9+.\-]*:/i.test(raw) ? raw : `https://${raw}`;

    let warning = '';
    try {
      const parsed = new URL(formattedURL);
      if (/^https?:$/.test(parsed.protocol) && !parsed.hostname.includes('.')) {
        warning = '⚠️ الرابط لا يبدو صحيحاً (لا يحتوي على نطاق مثل .com)';
      }
    } catch (_) {
      warning = '⚠️ الرابط غير صالح';
    }

    return {
      data: formattedURL,
      preview: previewLines([`رابط: ${formattedURL}`, warning])
    };
  }

  /* ----- WhatsApp ----- */
  getWhatsAppContent() {
    const phone = getVal('whatsapp-phone').trim();
    const message = getVal('whatsapp-message').trim();

    if (!phone) {
      return { data: '', preview: 'يرجى إدخال رقم الهاتف مع رمز الدولة' };
    }

    // wa.me needs digits only: no +, spaces, dashes, brackets or leading 00
    let digits = phone.replace(/\D/g, '');
    if (digits.startsWith('00')) digits = digits.slice(2);

    if (digits.length < 8) {
      return { data: '', preview: 'رقم الهاتف قصير جداً — أدخل الرقم كاملاً مع رمز الدولة' };
    }

    const url = `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

    return {
      data: url,
      preview: previewLines([
        'رابط واتساب:',
        `الرقم: +${digits}`,
        message ? `الرسالة: ${message}` : '',
        `الرابط: ${url}`
      ])
    };
  }

  /* ----- WiFi ----- */
  getWiFiContent() {
    const ssid = getVal('wifi-ssid');
    const password = getVal('wifi-password');
    const security = getVal('wifi-security');
    const hidden = getChecked('wifi-hidden');

    if (!ssid.trim()) {
      return { data: '', preview: 'يرجى إدخال اسم الشبكة (SSID)' };
    }

    if (security !== 'nopass' && !password) {
      return { data: '', preview: 'يرجى إدخال كلمة مرور الشبكة (أو اختر "بدون حماية")' };
    }

    let wifiString = `WIFI:T:${security};S:${escapeWifi(ssid)};`;
    if (security !== 'nopass') {
      wifiString += `P:${escapeWifi(password)};`;
    }
    if (hidden) {
      wifiString += 'H:true;';
    }
    wifiString += ';';

    const securityNames = { WPA: 'WPA/WPA2/WPA3', WEP: 'WEP', nopass: 'بدون حماية' };

    return {
      data: wifiString,
      preview: previewLines([
        'شبكة واي فاي:',
        `الاسم: ${ssid}`,
        `الحماية: ${securityNames[security] || security}`,
        security !== 'nopass' ? `كلمة المرور: ${'•'.repeat(password.length)}` : '',
        hidden ? 'شبكة مخفية' : ''
      ])
    };
  }

  /* ----- vCard ----- */
  getContactContent() {
    const firstName = getVal('contact-firstname').trim();
    const lastName = getVal('contact-lastname').trim();
    const organization = getVal('contact-organization').trim();
    const title = getVal('contact-title').trim();
    const phone = getVal('contact-phone').trim();
    const email = getVal('contact-email').trim();
    const website = getVal('contact-website').trim();
    const address = getVal('contact-address').trim();

    if (!firstName && !lastName) {
      return { data: '', preview: 'يرجى إدخال الاسم على الأقل' };
    }

    const fullName = `${firstName} ${lastName}`.trim();

    const vCard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${escapeVText(lastName)};${escapeVText(firstName)};;;`,
      `FN:${escapeVText(fullName)}`,
      organization ? `ORG:${escapeVText(organization)}` : '',
      title ? `TITLE:${escapeVText(title)}` : '',
      phone ? `TEL;TYPE=CELL:${phone.replace(/[^\d+]/g, '')}` : '',
      email ? `EMAIL:${email}` : '',
      website ? `URL:${website}` : '',
      address ? `ADR:;;${escapeVText(address)};;;;` : '',
      'END:VCARD'
    ].filter(line => line !== '').join('\n');

    return {
      data: vCard,
      preview: previewLines([
        'بطاقة تعريف:',
        `الاسم: ${fullName}`,
        organization ? `الشركة: ${organization}` : '',
        title ? `المسمى الوظيفي: ${title}` : '',
        phone ? `الهاتف: ${phone}` : '',
        email ? `الإيميل: ${email}` : '',
        website ? `الموقع: ${website}` : '',
        address ? `العنوان: ${address}` : ''
      ])
    };
  }

  /* ----- SMS ----- */
  getSMSContent() {
    const phone = getVal('sms-phone').trim();
    const message = getVal('sms-message').trim();

    if (!phone) {
      return { data: '', preview: 'يرجى إدخال رقم الهاتف' };
    }

    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const smsString = message ? `SMSTO:${cleanPhone}:${message}` : `SMSTO:${cleanPhone}`;

    return {
      data: smsString,
      preview: previewLines([
        `رسالة نصية إلى: ${cleanPhone}`,
        message ? `المحتوى: ${message}` : 'بدون محتوى'
      ])
    };
  }

  /* ----- Email ----- */
  getEmailContent() {
    const email = getVal('email-to').trim();
    const subject = getVal('email-subject').trim();
    const body = getVal('email-body').trim();

    if (!email) {
      return { data: '', preview: 'يرجى إدخال عنوان البريد الإلكتروني' };
    }

    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);

    const emailString = `mailto:${email}${params.length ? '?' + params.join('&') : ''}`;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    return {
      data: emailString,
      preview: previewLines([
        `بريد إلكتروني إلى: ${email}`,
        validEmail ? '' : '⚠️ عنوان البريد لا يبدو صحيحاً',
        subject ? `الموضوع: ${subject}` : '',
        body ? `المحتوى: ${body.substring(0, 100)}${body.length > 100 ? '...' : ''}` : ''
      ])
    };
  }

  /* ----- Location ----- */
  getLocationContent() {
    const latRaw = getVal('location-lat').trim();
    const lngRaw = getVal('location-lng').trim();
    const name = getVal('location-name').trim();
    const format = getVal('location-format') || 'maps';

    if (!latRaw || !lngRaw) {
      return { data: '', preview: 'يرجى إدخال إحداثيات الموقع' };
    }

    const lat = parseFloat(latRaw);
    const lng = parseFloat(lngRaw);

    if (isNaN(lat) || lat < -90 || lat > 90) {
      return { data: '', preview: 'خط العرض يجب أن يكون بين -90 و 90' };
    }
    if (isNaN(lng) || lng < -180 || lng > 180) {
      return { data: '', preview: 'خط الطول يجب أن يكون بين -180 و 180' };
    }

    let locationString;
    if (format === 'geo') {
      // geo: works on Android, not reliably on iPhone
      locationString = name
        ? `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(name)})`
        : `geo:${lat},${lng}`;
    } else {
      // Google Maps link: opens on every phone
      locationString = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    }

    return {
      data: locationString,
      preview: previewLines([
        'موقع جغرافي:',
        `خط العرض: ${lat}`,
        `خط الطول: ${lng}`,
        name ? `الاسم: ${name}` : '',
        format === 'geo' ? 'الصيغة: geo (أندرويد)' : 'الصيغة: رابط خرائط Google (كل الأجهزة)'
      ])
    };
  }

  /* ----- App store ----- */
  getAppContent() {
    const store = getVal('app-store');
    const appId = getVal('app-id').trim();
    const appUrl = getVal('app-url').trim();

    let finalUrl = '';
    let storeName = '';

    if (appUrl) {
      finalUrl = /^https?:\/\//i.test(appUrl) ? appUrl : `https://${appUrl}`;
      storeName = 'رابط مباشر';
    } else if (appId) {
      switch (store) {
        case 'android':
          finalUrl = `https://play.google.com/store/apps/details?id=${encodeURIComponent(appId)}`;
          storeName = 'Google Play';
          break;
        case 'ios': {
          const numericId = appId.replace(/\D/g, '');
          if (!numericId) {
            return { data: '', preview: 'معرف تطبيق Apple يجب أن يكون رقماً (مثل 123456789)' };
          }
          finalUrl = `https://apps.apple.com/app/id${numericId}`;
          storeName = 'App Store';
          break;
        }
        case 'windows':
          finalUrl = `https://apps.microsoft.com/detail/${encodeURIComponent(appId)}`;
          storeName = 'Microsoft Store';
          break;
      }
    }

    if (!finalUrl) {
      return { data: '', preview: 'يرجى إدخال معرف التطبيق أو الرابط المباشر' };
    }

    return {
      data: finalUrl,
      preview: previewLines([
        'تطبيق للتحميل:',
        `المتجر: ${storeName}`,
        !appUrl && appId ? `معرف التطبيق: ${appId}` : '',
        `الرابط: ${finalUrl}`
      ])
    };
  }

  /* ----- Calendar ----- */
  getCalendarContent() {
    const title = getVal('calendar-title').trim();
    const start = getVal('calendar-start');
    const end = getVal('calendar-end');
    const location = getVal('calendar-location').trim();
    const description = getVal('calendar-description').trim();
    const allDay = getChecked('calendar-allday');
    const format = getVal('calendar-format') || 'google';

    if (!title || !start) {
      return { data: '', preview: 'يرجى إدخال عنوان الحدث وتاريخ البداية على الأقل' };
    }

    let startStr, endStr, startLabel, endLabel;

    if (allDay) {
      // Work with plain dates (no timezone conversion → no day shift)
      const startDate = start.split('T')[0];
      const endDate = (end || start).split('T')[0];

      if (endDate < startDate) {
        return { data: '', preview: 'تاريخ النهاية قبل تاريخ البداية' };
      }

      // End date is exclusive in calendars → add one day
      const [y, m, d] = endDate.split('-').map(Number);
      const exclusiveEnd = new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);

      startStr = startDate.replace(/-/g, '');
      endStr = exclusiveEnd.replace(/-/g, '');
      startLabel = startDate;
      endLabel = endDate;
    } else {
      const startDate = new Date(start);
      const endDate = end ? new Date(end) : new Date(startDate.getTime() + 60 * 60 * 1000);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return { data: '', preview: 'تاريخ غير صالح' };
      }
      if (endDate < startDate) {
        return { data: '', preview: 'تاريخ النهاية قبل تاريخ البداية' };
      }

      const toUTC = date => date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      startStr = toUTC(startDate);
      endStr = toUTC(endDate);
      startLabel = startDate.toLocaleString('ar');
      endLabel = endDate.toLocaleString('ar');
    }

    let data;
    if (format === 'ical') {
      data = [
        'BEGIN:VEVENT',
        `SUMMARY:${escapeVText(title)}`,
        allDay ? `DTSTART;VALUE=DATE:${startStr}` : `DTSTART:${startStr}`,
        allDay ? `DTEND;VALUE=DATE:${endStr}` : `DTEND:${endStr}`,
        location ? `LOCATION:${escapeVText(location)}` : '',
        description ? `DESCRIPTION:${escapeVText(description)}` : '',
        'END:VEVENT'
      ].filter(Boolean).join('\n');
    } else {
      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: title,
        dates: `${startStr}/${endStr}`
      });
      if (description) params.set('details', description);
      if (location) params.set('location', location);
      data = `https://calendar.google.com/calendar/render?${params.toString()}`;
    }

    return {
      data,
      preview: previewLines([
        'حدث في التقويم:',
        `العنوان: ${title}`,
        `البداية: ${startLabel}`,
        `النهاية: ${endLabel}`,
        allDay ? 'حدث طوال اليوم' : '',
        location ? `المكان: ${location}` : '',
        description ? `الوصف: ${description.substring(0, 100)}${description.length > 100 ? '...' : ''}` : '',
        format === 'ical' ? 'الصيغة: حدث مباشر (iCal)' : 'الصيغة: رابط تقويم Google'
      ])
    };
  }

  /* ----- UI helpers ----- */
  updateSMSCounter() {
    const message = getVal('sms-message');
    const counter = document.getElementById('sms-counter');
    if (!counter) return;

    const length = [...message].length;
    const isGSM = GSM7_REGEX.test(message);
    const single = isGSM ? 160 : 70;
    const multi = isGSM ? 153 : 67;
    const parts = length === 0 ? 0 : (length <= single ? 1 : Math.ceil(length / multi));

    counter.textContent = `${length}/${single} حرف · ${parts} رسالة${isGSM ? '' : ' (حروف عربية/خاصة: 70 حرف للرسالة)'}`;
    counter.classList.toggle('over', parts > 1);
  }

  handleAllDayEvent() {
    const allDay = getChecked('calendar-allday');
    const startInput = document.getElementById('calendar-start');
    const endInput = document.getElementById('calendar-end');

    [startInput, endInput].forEach(input => {
      if (!input) return;
      const value = input.value;
      if (allDay) {
        input.type = 'date';
        input.value = value ? value.split('T')[0] : '';
      } else {
        input.type = 'datetime-local';
        input.value = value ? `${value.split('T')[0]}T09:00` : '';
      }
    });

    if (window.qrGenerator) window.qrGenerator.generateQR();
  }

  updateAppStorePlaceholder() {
    const store = getVal('app-store');
    const appIdInput = document.getElementById('app-id');
    const appUrlInput = document.getElementById('app-url');
    if (!appIdInput || !appUrlInput) return;

    const placeholders = {
      android: ['com.example.app', 'https://play.google.com/store/apps/details?id=...'],
      ios: ['123456789', 'https://apps.apple.com/app/id123456789'],
      windows: ['9wzdncrfhvjl', 'https://apps.microsoft.com/detail/...']
    };
    const [idPh, urlPh] = placeholders[store] || placeholders.android;
    appIdInput.placeholder = idPh;
    appUrlInput.placeholder = urlPh;

    if (window.qrGenerator) window.qrGenerator.generateQR();
  }

  updateWifiPasswordState() {
    const noPass = getVal('wifi-security') === 'nopass';
    const pwd = document.getElementById('wifi-password');
    if (pwd) {
      pwd.disabled = noPass;
      pwd.closest('.form-row')?.classList.toggle('disabled', noPass);
    }
  }
}

/* ---------- Global helpers ---------- */

function togglePassword(inputId, button) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const icon = button ? button.querySelector('i') : null;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  if (icon) icon.className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
  if (button) button.setAttribute('aria-label', show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');
}

function getCurrentLocation() {
  if (!('geolocation' in navigator)) {
    showToast('المتصفح لا يدعم تحديد الموقع', 'error');
    return;
  }
  if (!window.isSecureContext) {
    showToast('تحديد الموقع يحتاج أن يكون الموقع على HTTPS', 'warning');
    return;
  }

  showToast('جاري تحديد موقعك...', 'info');

  navigator.geolocation.getCurrentPosition(
    (position) => {
      document.getElementById('location-lat').value = position.coords.latitude.toFixed(6);
      document.getElementById('location-lng').value = position.coords.longitude.toFixed(6);
      if (window.qrGenerator) window.qrGenerator.generateQR();
      showToast('تم تحديد موقعك بنجاح!', 'success');
    },
    (error) => {
      const messages = {
        1: 'تم رفض إذن الوصول للموقع',
        2: 'معلومات الموقع غير متاحة',
        3: 'انتهت مهلة تحديد الموقع'
      };
      showToast(messages[error.code] || 'فشل في تحديد الموقع', 'error');
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

function showToast(message, type = 'success') {
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'status');

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };

  const icon = document.createElement('i');
  icon.className = `fas ${icons[type] || icons.info}`;
  const text = document.createElement('span');
  text.textContent = message;

  toast.append(icon, text);
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
