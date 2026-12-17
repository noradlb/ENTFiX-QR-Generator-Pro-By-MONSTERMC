/* ===================================
   ENTFiX QR Generator Pro - Main App
   =================================== */

(function () {
  'use strict';

  function init() {
    if (typeof QRCodeStyling === 'undefined') {
      const box = document.getElementById('qr-code');
      if (box) {
        box.textContent = 'تعذر تحميل مكتبة QR — تأكد من اتصالك بالإنترنت ثم حدّث الصفحة.';
      }
      console.error('QRCodeStyling library not loaded');
      return;
    }

    window.contentTypes = new QRContentTypes();
    window.contentTypes.init();

    window.qrGenerator = new QRGenerator(window.contentTypes);
    window.qrGenerator.init();

    setupKeyboardShortcuts();
  }

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = (e.key || '').toLowerCase();
      const gen = window.qrGenerator;
      if (!gen) return;

      // Ctrl/Cmd + S → save settings
      if (mod && key === 's') {
        e.preventDefault();
        gen.saveSettings(true);
        return;
      }

      // Ctrl/Cmd + Shift + D → SVG, Ctrl/Cmd + D → PNG
      if (mod && key === 'd') {
        e.preventDefault();
        if (e.shiftKey) gen.downloadSVG();
        else gen.downloadPNG();
        return;
      }

      // Escape → leave the current field
      if (key === 'escape') {
        document.activeElement?.blur();
      }
    });
  }

  // Log unexpected errors (no noisy popups for the user)
  window.addEventListener('error', (e) => console.error('Global error:', e.error || e.message));
  window.addEventListener('unhandledrejection', (e) => console.error('Unhandled promise rejection:', e.reason));

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
