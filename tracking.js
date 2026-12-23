// ENQUIRY TRACKING (loaded on every page)
// Records WhatsApp taps, phone taps and successful form submissions in
// Google Analytics, Google Ads and Meta.

(function () {
  function pageName() {
    return window.location.pathname.replace(/^\/|\.html$/g, '') || 'home';
  }

  function sendGoogle(name, params) {
    if (typeof gtag !== 'undefined') gtag('event', name, params);
  }

  function sendMeta(name, params) {
    if (typeof fbq !== 'undefined') fbq('track', name, params);
  }

  // Call this only after the enquiry has been sent.
  window.trackEnquiry = function (programme) {
    sendGoogle('generate_lead', { method: 'form', programme: programme, page_name: pageName() });
    sendGoogle('conversion', { send_to: 'AW-18223381052/bMoxCInryrscELz0yvFD' });
    sendMeta('Lead', { content_name: programme });
  };

  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href*="wa.me"], a[href^="tel:"]');
    if (!link) return;
    const isPhone = link.protocol === 'tel:';
    sendGoogle(isPhone ? 'phone_click' : 'whatsapp_click', {
      page_name: pageName(),
      cta: link.dataset.cta || (link.classList.contains('whatsapp-float') ? 'float' : 'link')
    });
    sendMeta('Contact', { content_name: pageName(), method: isPhone ? 'phone' : 'whatsapp' });
  });
})();
