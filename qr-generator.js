/* ===================================
   ENTFiX QR Generator Pro - QR Generator
   =================================== */

/* ---------- Icon library (Font Awesome Free, drawn locally → no CORS issues) ---------- */
const LOGO_LIBRARY = [
  // Social
  { name: 'Facebook', icon: 'fa-brands fa-facebook', color: '#1877F2' },
  { name: 'Instagram', icon: 'fa-brands fa-instagram', color: '#E4405F' },
  { name: 'X (Twitter)', icon: 'fa-brands fa-x-twitter', color: '#000000' },
  { name: 'YouTube', icon: 'fa-brands fa-youtube', color: '#FF0000' },
  { name: 'TikTok', icon: 'fa-brands fa-tiktok', color: '#000000' },
  { name: 'Snapchat', icon: 'fa-brands fa-snapchat', color: '#000000', bg: '#FFFC00' },
  { name: 'LinkedIn', icon: 'fa-brands fa-linkedin', color: '#0A66C2' },
  { name: 'Pinterest', icon: 'fa-brands fa-pinterest', color: '#E60023' },
  { name: 'Reddit', icon: 'fa-brands fa-reddit', color: '#FF4500' },
  { name: 'Threads', icon: 'fa-brands fa-threads', color: '#000000' },
  { name: 'Tumblr', icon: 'fa-brands fa-tumblr', color: '#36465D' },
  { name: 'Behance', icon: 'fa-brands fa-behance', color: '#1769FF' },
  { name: 'Dribbble', icon: 'fa-brands fa-dribbble', color: '#EA4C89' },
  // Messaging
  { name: 'WhatsApp', icon: 'fa-brands fa-whatsapp', color: '#25D366' },
  { name: 'Telegram', icon: 'fa-brands fa-telegram', color: '#26A5E4' },
  { name: 'Messenger', icon: 'fa-brands fa-facebook-messenger', color: '#0084FF' },
  { name: 'Signal', icon: 'fa-brands fa-signal-messenger', color: '#3A76F0' },
  { name: 'Viber', icon: 'fa-brands fa-viber', color: '#7360F2' },
  { name: 'WeChat', icon: 'fa-brands fa-weixin', color: '#07C160' },
  { name: 'Line', icon: 'fa-brands fa-line', color: '#06C755' },
  { name: 'Discord', icon: 'fa-brands fa-discord', color: '#5865F2' },
  { name: 'Skype', icon: 'fa-brands fa-skype', color: '#00AFF0' },
  { name: 'Slack', icon: 'fa-brands fa-slack', color: '#4A154B' },
  // Contact
  { name: 'موقع إلكتروني', icon: 'fa-solid fa-globe', color: '#1D3F8B' },
  { name: 'إيميل', icon: 'fa-solid fa-envelope', color: '#EA4335' },
  { name: 'هاتف', icon: 'fa-solid fa-phone', color: '#34A853' },
  { name: 'رسالة نصية', icon: 'fa-solid fa-comment-sms', color: '#1D3F8B' },
  { name: 'مكالمة فيديو', icon: 'fa-solid fa-video', color: '#2D8CFF' },
  { name: 'واي فاي', icon: 'fa-solid fa-wifi', color: '#1D3F8B' },
  { name: 'بطاقة تعريف', icon: 'fa-solid fa-user-tie', color: '#1D3F8B' },
  // Tech
  { name: 'Google', icon: 'fa-brands fa-google', color: '#4285F4' },
  { name: 'Apple', icon: 'fa-brands fa-apple', color: '#000000' },
  { name: 'Microsoft', icon: 'fa-brands fa-microsoft', color: '#5E5E5E' },
  { name: 'Android', icon: 'fa-brands fa-android', color: '#3DDC84' },
  { name: 'Google Play', icon: 'fa-brands fa-google-play', color: '#01875F' },
  { name: 'App Store', icon: 'fa-brands fa-app-store-ios', color: '#0D96F6' },
  { name: 'GitHub', icon: 'fa-brands fa-github', color: '#181717' },
  { name: 'Chrome', icon: 'fa-brands fa-chrome', color: '#4285F4' },
  { name: 'WordPress', icon: 'fa-brands fa-wordpress', color: '#21759B' },
  { name: 'Figma', icon: 'fa-brands fa-figma', color: '#F24E1E' },
  { name: 'Dropbox', icon: 'fa-brands fa-dropbox', color: '#0061FF' },
  { name: 'Google Drive', icon: 'fa-brands fa-google-drive', color: '#1FA463' },
  { name: 'Medium', icon: 'fa-brands fa-medium', color: '#000000' },
  // Commerce & payment
  { name: 'متجر', icon: 'fa-solid fa-store', color: '#1D3F8B' },
  { name: 'سلة تسوق', icon: 'fa-solid fa-cart-shopping', color: '#1D3F8B' },
  { name: 'Amazon', icon: 'fa-brands fa-amazon', color: '#FF9900' },
  { name: 'PayPal', icon: 'fa-brands fa-paypal', color: '#003087' },
  { name: 'Visa', icon: 'fa-brands fa-cc-visa', color: '#1A1F71' },
  { name: 'Mastercard', icon: 'fa-brands fa-cc-mastercard', color: '#EB001B' },
  { name: 'Stripe', icon: 'fa-brands fa-stripe-s', color: '#635BFF' },
  { name: 'Shopify', icon: 'fa-brands fa-shopify', color: '#7AB55C' },
  { name: 'eBay', icon: 'fa-brands fa-ebay', color: '#E53238' },
  { name: 'Etsy', icon: 'fa-brands fa-etsy', color: '#F16521' },
  { name: 'Bitcoin', icon: 'fa-brands fa-bitcoin', color: '#F7931A' },
  { name: 'Ethereum', icon: 'fa-brands fa-ethereum', color: '#627EEA' },
  // Media & gaming
  { name: 'Spotify', icon: 'fa-brands fa-spotify', color: '#1DB954' },
  { name: 'SoundCloud', icon: 'fa-brands fa-soundcloud', color: '#FF5500' },
  { name: 'Twitch', icon: 'fa-brands fa-twitch', color: '#9146FF' },
  { name: 'Vimeo', icon: 'fa-brands fa-vimeo-v', color: '#1AB7EA' },
  { name: 'موسيقى', icon: 'fa-solid fa-music', color: '#E91E63' },
  { name: 'كاميرا', icon: 'fa-solid fa-camera', color: '#495057' },
  { name: 'Steam', icon: 'fa-brands fa-steam', color: '#171A21' },
  { name: 'PlayStation', icon: 'fa-brands fa-playstation', color: '#003791' },
  { name: 'Xbox', icon: 'fa-brands fa-xbox', color: '#107C10' },
  { name: 'ألعاب', icon: 'fa-solid fa-gamepad', color: '#6F42C1' },
  // Places & travel
  { name: 'موقع على الخريطة', icon: 'fa-solid fa-location-dot', color: '#EA4335' },
  { name: 'خريطة', icon: 'fa-solid fa-map-location-dot', color: '#34A853' },
  { name: 'Uber', icon: 'fa-brands fa-uber', color: '#000000' },
  { name: 'Waze', icon: 'fa-brands fa-waze', color: '#33CCFF' },
  { name: 'Airbnb', icon: 'fa-brands fa-airbnb', color: '#FF5A5F' },
  { name: 'فندق', icon: 'fa-solid fa-hotel', color: '#1D3F8B' },
  { name: 'طيران', icon: 'fa-solid fa-plane', color: '#0D6EFD' },
  // Life & business
  { name: 'مطعم', icon: 'fa-solid fa-utensils', color: '#E67E22' },
  { name: 'تقويم', icon: 'fa-solid fa-calendar-days', color: '#1D3F8B' },
  { name: 'تعليم', icon: 'fa-solid fa-graduation-cap', color: '#6F42C1' },
  { name: 'كتاب', icon: 'fa-solid fa-book', color: '#8B4513' },
  { name: 'صحة', icon: 'fa-solid fa-heart-pulse', color: '#E74C3C' },
  { name: 'رياضة', icon: 'fa-solid fa-dumbbell', color: '#212529' },
  { name: 'أخبار', icon: 'fa-solid fa-newspaper', color: '#495057' },
  { name: 'عمل', icon: 'fa-solid fa-briefcase', color: '#795548' },
  { name: 'منزل', icon: 'fa-solid fa-house', color: '#1D3F8B' },
  { name: 'هدية', icon: 'fa-solid fa-gift', color: '#DC3545' },
  { name: 'نجمة', icon: 'fa-solid fa-star', color: '#F5B301' }
];

/* ---------- Themes (all checked for scan contrast) ---------- */
const QR_THEMES = {
  default: {
    color: '#1D3F8B', bgColor: '#ffffff', eyeOuterColor: '#128C7E', eyeInnerColor: '#1D3F8B',
    dotStyle: 'rounded', eyeOuterStyle: 'extra-rounded', eyeInnerStyle: 'dot'
  },
  whatsapp: {
    color: '#075E54', bgColor: '#ffffff', eyeOuterColor: '#128C7E', eyeInnerColor: '#075E54',
    dotStyle: 'dots', eyeOuterStyle: 'extra-rounded', eyeInnerStyle: 'dot'
  },
  gold: {
    color: '#7A5C00', bgColor: '#FFF8E1', eyeOuterColor: '#5C4300', eyeInnerColor: '#7A5C00',
    dotStyle: 'classy-rounded', eyeOuterStyle: 'extra-rounded', eyeInnerStyle: 'dot'
  },
  minimal: {
    color: '#000000', bgColor: '#ffffff', eyeOuterColor: '#000000', eyeInnerColor: '#000000',
    dotStyle: 'square', eyeOuterStyle: 'square', eyeInnerStyle: 'square'
  }
};

const THEME_NAMES_AR = { default: 'الافتراضي', whatsapp: 'واتساب', gold: 'الذهبي', minimal: 'البسيط' };

const DEFAULT_DIMENSIONS = { size: '400', margin: '10', logoSize: '0.25', logoMargin: '6' };

const SETTINGS_KEY = 'entfix-qr-settings';

/* ---------- Color helpers ---------- */
function hexToRgb(hex) {
  const h = String(hex).replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// The QR library writes JS strings byte-by-byte (charCode & 0xFF), which breaks Arabic.
// Converting to a UTF-8 "binary string" first makes every non-Latin character encode correctly.
function toUtf8Binary(str) {
  const bytes = new TextEncoder().encode(str);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
  return out;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/* ---------- Generator ---------- */
class QRGenerator {
  constructor(contentTypes) {
    this.contentTypes = contentTypes;
    this.qrCode = null;
    this.logoData = null;
    this.selectedLogoName = null;
    this.lastData = '';
    this._timer = null;
    this._saveTimer = null;
  }

  init() {
    this.buildLogoLibrary();
    this.initializeEventListeners();
    this.loadSettings();
    this.updateRangeOutputs();
    this.generateQR();
  }

  /* ----- Setup ----- */
  buildLogoLibrary() {
    const grid = document.getElementById('logo-library');
    if (!grid) return;
    grid.innerHTML = '';

    LOGO_LIBRARY.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'logo-option';
      btn.title = item.name;
      btn.setAttribute('aria-label', item.name);
      btn.dataset.name = item.name;
      btn.style.setProperty('--icon-color', item.color);
      if (item.bg) btn.style.setProperty('--icon-bg', item.bg);

      const icon = document.createElement('i');
      icon.className = item.icon;
      btn.appendChild(icon);

      btn.addEventListener('click', () => this.selectLibraryLogo(item, btn));
      grid.appendChild(btn);
    });

    const counter = document.getElementById('logo-count');
    if (counter) counter.textContent = LOGO_LIBRARY.length;
  }

  initializeEventListeners() {
    // Ranges
    ['size', 'margin', 'logoSize', 'logoMargin'].forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('input', () => {
          this.updateRangeOutput(id);
          this.scheduleGenerate();
        });
      }
    });

    // Colors, caption, style selects, transparency
    ['color', 'eyeOuterColor', 'eyeInnerColor', 'bgColor', 'caption'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.scheduleGenerate());
    });
    ['dotStyle', 'eyeOuterStyle', 'eyeInnerStyle', 'transparentBg'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', () => this.generateQR());
    });

    // All content inputs inside the content forms
    document.querySelectorAll('#content-forms input, #content-forms select, #content-forms textarea').forEach(input => {
      const eventType = (input.type === 'checkbox' || input.tagName === 'SELECT') ? 'change' : 'input';
      input.addEventListener(eventType, () => this.scheduleGenerate());
    });

    // Logo upload & removal
    document.getElementById('logoUploader')?.addEventListener('change', (e) => this.handleLogoUpload(e));
    document.getElementById('remove-logo-btn')?.addEventListener('click', () => this.removeLogo());

    // Themes
    document.querySelectorAll('[data-theme]').forEach(btn => {
      btn.addEventListener('click', () => this.applyTheme(btn.dataset.theme));
    });

    // Actions
    document.getElementById('download-png-btn')?.addEventListener('click', () => this.downloadPNG());
    document.getElementById('download-svg-btn')?.addEventListener('click', () => this.downloadSVG());
    document.getElementById('copy-btn')?.addEventListener('click', () => this.copyToClipboard());
    document.getElementById('reset-btn')?.addEventListener('click', () => this.resetSettings());

    // Auto-save design settings on any change in the design panels
    document.querySelectorAll('.design-panel input, .design-panel select').forEach(input => {
      if (input.type === 'file') return;
      input.addEventListener('change', () => this.scheduleSave());
    });
  }

  updateRangeOutputs() {
    ['size', 'margin', 'logoSize', 'logoMargin'].forEach(id => this.updateRangeOutput(id));
  }

  updateRangeOutput(id) {
    const input = document.getElementById(id);
    const output = document.getElementById(id + 'Output');
    if (!input || !output) return;
    output.textContent = id === 'logoSize'
      ? Math.round(parseFloat(input.value) * 100) + '%'
      : input.value + 'px';
  }

  /* ----- Logos ----- */
  async selectLibraryLogo(item, btn) {
    try {
      this.logoData = await this.renderIconLogo(item);
      this.selectedLogoName = item.name;
      this.markSelectedLogo(btn);
      this.generateQR();
      this.scheduleSave();
    } catch (error) {
      console.error('Icon render error:', error);
      showToast('تعذر تحميل الأيقونة، حاول مرة أخرى', 'error');
    }
  }

  markSelectedLogo(btn) {
    document.querySelectorAll('.logo-option').forEach(b => {
      b.classList.toggle('selected', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.getElementById('remove-logo-btn')?.classList.toggle('active', !btn && !this.logoData);
  }

  // Draws a Font Awesome glyph on a canvas → PNG data URL (same-origin, so downloads/copy always work)
  async renderIconLogo(item) {
    const probe = document.createElement('i');
    probe.className = item.icon;
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;';
    document.body.appendChild(probe);
    const style = getComputedStyle(probe, '::before');
    const glyph = style.content.replace(/^["']|["']$/g, '');
    const family = style.fontFamily;
    const weight = style.fontWeight;
    probe.remove();

    if (!glyph || glyph === 'none') throw new Error('Glyph not found: ' + item.icon);

    await document.fonts.load(`${weight} 100px ${family}`, glyph);

    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Rounded tile background
    const r = 48;
    ctx.fillStyle = item.bg || '#ffffff';
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.arcTo(size, 0, size, size, r);
    ctx.arcTo(size, size, 0, size, r);
    ctx.arcTo(0, size, 0, 0, r);
    ctx.arcTo(0, 0, size, 0, r);
    ctx.closePath();
    ctx.fill();

    // Measure, then scale glyph to fit nicely and center it exactly
    ctx.font = `${weight} 100px ${family}`;
    let m = ctx.measureText(glyph);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const fontSize = 100 * (size * 0.68) / Math.max(w, h, 1);

    ctx.font = `${weight} ${fontSize}px ${family}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    m = ctx.measureText(glyph);
    const gw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const x = size / 2 - gw / 2 + m.actualBoundingBoxLeft;
    const y = size / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;

    ctx.fillStyle = item.color;
    ctx.fillText(glyph, x, y);

    return canvas.toDataURL('image/png');
  }

  handleLogoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('يرجى اختيار ملف صورة صالح', 'error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast('حجم الملف كبير جداً. الحد الأقصى 10 ميجابايت', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        // Downscale to max 512px → small data URL (fast, and fits in saved settings)
        const img = await loadImage(event.target.result);
        const max = 512;
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);

        this.logoData = canvas.toDataURL('image/png');
        this.selectedLogoName = 'custom';
        document.querySelectorAll('.logo-option').forEach(b => b.classList.remove('selected'));
        document.getElementById('remove-logo-btn')?.classList.remove('active');
        this.generateQR();
        this.scheduleSave();
        showToast('تم رفع الشعار بنجاح!');
      } catch (err) {
        console.error(err);
        showToast('تعذر قراءة الصورة', 'error');
      }
    };
    reader.onerror = () => showToast('فشل في قراءة الملف', 'error');
    reader.readAsDataURL(file);
  }

  removeLogo() {
    this.logoData = null;
    this.selectedLogoName = null;
    const uploader = document.getElementById('logoUploader');
    if (uploader) uploader.value = '';
    this.markSelectedLogo(null);
    this.generateQR();
    this.scheduleSave();
  }

  /* ----- Themes ----- */
  applyTheme(themeName) {
    const theme = QR_THEMES[themeName];
    if (!theme) return;

    Object.entries(theme).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (el) el.value = value;
    });
    const transparent = document.getElementById('transparentBg');
    if (transparent) transparent.checked = false;

    document.querySelectorAll('[data-theme]').forEach(b => {
      b.classList.toggle('active', b.dataset.theme === themeName);
    });

    this.generateQR();
    this.scheduleSave();
    showToast(`تم تطبيق ثيم ${THEME_NAMES_AR[themeName] || themeName}`);
  }

  /* ----- Generation ----- */
  scheduleGenerate() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.generateQR(), 80);
  }

  generateQR() {
    clearTimeout(this._timer);
    if (!this.contentTypes) return;

    const content = this.contentTypes.getCurrentContent();
    this.updatePreview(content.preview);
    this.updateCaption();

    if (!content.data) {
      this.clearQR();
      this.updateWarnings([]);
      return;
    }

    try {
      const config = this.getQRConfig(content.data);
      const qr = new QRCodeStyling(config);
      const container = document.getElementById('qr-code');
      container.innerHTML = '';
      qr.append(container);
      this.qrCode = qr;
      this.lastData = content.data;
      this.updateWarnings(this.checkScannability(config));
    } catch (error) {
      console.error('Error generating QR code:', error);
      this.clearQR('المحتوى طويل جداً على كود QR — قلّل النص أو استخدم رابطاً');
      this.updateWarnings([]);
    }
  }

  clearQR(message = 'قم بملء البيانات المطلوبة لإنشاء الكود') {
    this.qrCode = null;
    this.lastData = '';
    const container = document.getElementById('qr-code');
    if (!container) return;
    container.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'qr-empty';
    const icon = document.createElement('i');
    icon.className = 'fas fa-qrcode';
    const text = document.createElement('span');
    text.textContent = message;
    box.append(icon, text);
    container.appendChild(box);
  }

  getDesign() {
    const v = (id, fallback) => document.getElementById(id)?.value || fallback;
    return {
      size: parseInt(v('size', 400), 10),
      margin: parseInt(v('margin', 10), 10),
      logoSize: parseFloat(v('logoSize', 0.25)),
      logoMargin: parseInt(v('logoMargin', 6), 10),
      transparentBg: document.getElementById('transparentBg')?.checked || false,
      color: v('color', '#1D3F8B'),
      eyeOuterColor: v('eyeOuterColor', '#128C7E'),
      eyeInnerColor: v('eyeInnerColor', '#1D3F8B'),
      bgColor: v('bgColor', '#ffffff'),
      dotStyle: v('dotStyle', 'rounded'),
      eyeOuterStyle: v('eyeOuterStyle', 'extra-rounded'),
      eyeInnerStyle: v('eyeInnerStyle', 'dot'),
      caption: (document.getElementById('caption')?.value || '').trim()
    };
  }

  getQRConfig(data) {
    const d = this.getDesign();
    const hasLogo = !!this.logoData;

    const config = {
      width: d.size,
      height: d.size,
      type: 'canvas',
      data: toUtf8Binary(data),
      margin: d.margin,
      qrOptions: {
        // H recovers ~30% damage → needed when a logo covers the middle
        errorCorrectionLevel: hasLogo ? 'H' : 'M'
      },
      dotsOptions: { color: d.color, type: d.dotStyle },
      cornersSquareOptions: { color: d.eyeOuterColor, type: d.eyeOuterStyle },
      cornersDotOptions: { color: d.eyeInnerColor, type: d.eyeInnerStyle },
      backgroundOptions: { color: d.transparentBg ? 'transparent' : d.bgColor }
    };

    if (hasLogo) {
      config.image = this.logoData;
      config.imageOptions = {
        crossOrigin: 'anonymous',
        margin: d.logoMargin,
        imageSize: d.logoSize,
        hideBackgroundDots: true
      };
    }

    return config;
  }

  checkScannability(config) {
    const warnings = [];
    const transparent = config.backgroundOptions.color === 'transparent';
    const bg = transparent ? '#ffffff' : config.backgroundOptions.color;

    const parts = [
      ['النقاط', config.dotsOptions.color],
      ['الزوايا الخارجية', config.cornersSquareOptions.color],
      ['وسط الزوايا', config.cornersDotOptions.color]
    ];

    parts.forEach(([label, color]) => {
      const ratio = contrastRatio(color, bg);
      if (ratio < 1.5) {
        warnings.push(`لون "${label}" قريب جداً من لون الخلفية — الكود غالباً لن يُقرأ`);
      } else if (relativeLuminance(color) > relativeLuminance(bg)) {
        warnings.push(`لون "${label}" أفتح من الخلفية (كود معكوس) — كثير من تطبيقات الجوال لا تقرأه`);
      } else if (ratio < 3) {
        warnings.push(`تباين "${label}" مع الخلفية ضعيف — اختر لوناً أغمق`);
      }
    });

    if (transparent) {
      warnings.push('الخلفية شفافة: تأكد أن الكود سيوضع على خلفية فاتحة');
    }

    return warnings;
  }

  updateWarnings(warnings) {
    const box = document.getElementById('scan-warnings');
    if (!box) return;
    box.innerHTML = '';
    if (!warnings.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    warnings.forEach(w => {
      const row = document.createElement('div');
      const icon = document.createElement('i');
      icon.className = 'fas fa-triangle-exclamation';
      const text = document.createElement('span');
      text.textContent = w;
      row.append(icon, text);
      box.appendChild(row);
    });
  }

  updateCaption() {
    const d = this.getDesign();
    const captionElement = document.getElementById('qr-caption');
    if (!captionElement) return;
    captionElement.textContent = d.caption;
    captionElement.style.display = d.caption ? 'block' : 'none';
    captionElement.style.color = d.color;
  }

  updatePreview(previewText) {
    const previewElement = document.getElementById('preview-content');
    if (previewElement) previewElement.textContent = previewText || '';
  }

  /* ----- Export (caption is included in the files) ----- */
  async buildPngBlob() {
    const pngBlob = await this.qrCode.getRawData('png');
    const d = this.getDesign();
    if (!d.caption) return pngBlob;

    const url = URL.createObjectURL(pngBlob);
    try {
      const img = await loadImage(url);
      const fontSize = Math.max(14, Math.round(img.width * 0.06));
      const captionHeight = Math.round(fontSize * 2.2);

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height + captionHeight;
      const ctx = canvas.getContext('2d');

      if (!d.transparentBg) {
        ctx.fillStyle = d.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      ctx.fillStyle = d.color;
      ctx.font = `bold ${fontSize}px "Segoe UI", Tahoma, Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = 'rtl';
      ctx.fillText(d.caption, canvas.width / 2, img.height + captionHeight / 2 - fontSize * 0.2, canvas.width * 0.92);

      return await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async buildSvgBlob() {
    const svgBlob = await this.qrCode.getRawData('svg');
    const d = this.getDesign();
    if (!d.caption) return svgBlob;

    const text = await svgBlob.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const svg = doc.documentElement;
    const NS = 'http://www.w3.org/2000/svg';

    const width = parseFloat(svg.getAttribute('width')) || d.size;
    const height = parseFloat(svg.getAttribute('height')) || d.size;
    const fontSize = Math.max(14, Math.round(width * 0.06));
    const captionHeight = Math.round(fontSize * 2.2);

    if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const vb = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number);
    svg.setAttribute('viewBox', `${vb[0]} ${vb[1]} ${vb[2]} ${vb[3] + captionHeight}`);
    svg.setAttribute('height', String(height + captionHeight));

    if (!d.transparentBg) {
      const rect = doc.createElementNS(NS, 'rect');
      rect.setAttribute('x', String(vb[0]));
      rect.setAttribute('y', String(vb[1] + vb[3]));
      rect.setAttribute('width', String(vb[2]));
      rect.setAttribute('height', String(captionHeight));
      rect.setAttribute('fill', d.bgColor);
      svg.appendChild(rect);
    }

    const t = doc.createElementNS(NS, 'text');
    t.setAttribute('x', String(vb[0] + vb[2] / 2));
    t.setAttribute('y', String(vb[1] + vb[3] + captionHeight / 2));
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('dominant-baseline', 'middle');
    t.setAttribute('direction', 'rtl');
    t.setAttribute('font-family', 'Segoe UI, Tahoma, Arial, sans-serif');
    t.setAttribute('font-weight', 'bold');
    t.setAttribute('font-size', String(fontSize));
    t.setAttribute('fill', d.color);
    t.textContent = d.caption;
    svg.appendChild(t);

    const out = new XMLSerializer().serializeToString(doc);
    return new Blob([out], { type: 'image/svg+xml' });
  }

  fileName(ext) {
    const type = this.contentTypes?.currentType || 'qr';
    return `entfix-qr-${type}-${Date.now()}.${ext}`;
  }

  async downloadPNG() {
    if (!this.qrCode) {
      showToast('يرجى إدخال البيانات أولاً لإنشاء الكود', 'error');
      return;
    }
    try {
      downloadBlob(await this.buildPngBlob(), this.fileName('png'));
      showToast('تم تحميل الكود كصورة PNG');
    } catch (error) {
      console.error('Download error:', error);
      showToast('فشل في تحميل الملف', 'error');
    }
  }

  async downloadSVG() {
    if (!this.qrCode) {
      showToast('يرجى إدخال البيانات أولاً لإنشاء الكود', 'error');
      return;
    }
    try {
      downloadBlob(await this.buildSvgBlob(), this.fileName('svg'));
      showToast('تم تحميل الكود كملف SVG');
    } catch (error) {
      console.error('Download error:', error);
      showToast('فشل في تحميل الملف', 'error');
    }
  }

  async copyToClipboard() {
    if (!this.qrCode) {
      showToast('لا يوجد كود لنسخه', 'error');
      return;
    }

    if (navigator.clipboard && window.ClipboardItem) {
      try {
        // Passing a Promise keeps the user gesture alive (required by Safari)
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': this.buildPngBlob() })
        ]);
        showToast('تم نسخ الكود إلى الحافظة');
        return;
      } catch (err) {
        console.warn('Clipboard error, falling back to download:', err);
      }
    }

    try {
      downloadBlob(await this.buildPngBlob(), this.fileName('png'));
      showToast('المتصفح لا يدعم النسخ — تم تحميل الصورة بدلاً من ذلك', 'info');
    } catch (err) {
      showToast('فشل في نسخ الكود', 'error');
    }
  }

  /* ----- Settings ----- */
  collectSettings() {
    const ids = ['color', 'bgColor', 'eyeOuterColor', 'eyeInnerColor', 'dotStyle', 'eyeOuterStyle',
      'eyeInnerStyle', 'size', 'margin', 'logoSize', 'logoMargin', 'caption'];
    const values = {};
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) values[id] = el.value;
    });
    values.transparentBg = document.getElementById('transparentBg')?.checked || false;
    return { version: 2, values, logo: this.logoData, logoName: this.selectedLogoName };
  }

  scheduleSave() {
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this.saveSettings(false), 600);
  }

  saveSettings(notify = true) {
    const settings = this.collectSettings();
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      // Storage full → save without the logo
      try {
        settings.logo = null;
        settings.logoName = null;
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      } catch (_) {
        if (notify) showToast('تعذر حفظ الإعدادات في هذا المتصفح', 'warning');
        return;
      }
    }
    if (notify) showToast('تم حفظ الإعدادات');
  }

  loadSettings() {
    let settings;
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      settings = JSON.parse(raw);
    } catch (_) {
      return;
    }
    if (!settings || settings.version !== 2 || !settings.values) return;

    Object.entries(settings.values).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (!el || value === undefined) return;
      if (el.type === 'checkbox') el.checked = !!value;
      else el.value = value;
    });

    if (settings.logo) {
      this.logoData = settings.logo;
      this.selectedLogoName = settings.logoName || 'custom';
      const btn = [...document.querySelectorAll('.logo-option')].find(b => b.dataset.name === settings.logoName);
      this.markSelectedLogo(btn || null);
      document.getElementById('remove-logo-btn')?.classList.remove('active');
    }
  }

  resetSettings() {
    try { localStorage.removeItem(SETTINGS_KEY); } catch (_) { /* ignore */ }

    Object.entries(QR_THEMES.default).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (el) el.value = value;
    });
    Object.entries(DEFAULT_DIMENSIONS).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (el) el.value = value;
    });
    const caption = document.getElementById('caption');
    if (caption) caption.value = '';
    const transparent = document.getElementById('transparentBg');
    if (transparent) transparent.checked = false;

    this.logoData = null;
    this.selectedLogoName = null;
    const uploader = document.getElementById('logoUploader');
    if (uploader) uploader.value = '';
    this.markSelectedLogo(null);
    document.querySelectorAll('[data-theme]').forEach(b => b.classList.remove('active'));

    this.updateRangeOutputs();
    this.generateQR();
    showToast('تمت إعادة الضبط إلى الإعدادات الافتراضية', 'info');
  }
}
