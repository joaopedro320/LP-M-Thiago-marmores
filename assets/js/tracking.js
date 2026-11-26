/* ============================================================
   [QH4 SLOT 7] CONFIG DE RASTREAMENTO
   Edite apenas este bloco. Veja TRACKING-QH4.md.
============================================================= */
window.QH4 = {
  // WhatsApp que recebe os leads (DDI + DDD + numero, so digitos)
  whatsapp: '5584998425686',

  // Mensagem padrao dos botoes de WhatsApp
  defaultMsg: 'Olá! Vim pelo site da Thiago Mármores e gostaria de um orçamento.',

  // Rotulos de conversao do Google Ads (opcional). Formato: 'AW-XXXXXXXXX/AbCdEfGhIj'
  conversions: {
    whatsapp_click: '',
    thank_you_view: ''
  }
};

/* ---- helper de eventos (dataLayer padronizado) ---- */
window.dataLayer = window.dataLayer || [];
window.qh4Track = function (event, params) {
  var data = Object.assign({ event: event }, params || {});
  window.dataLayer.push(data);
  try {
    var label = window.QH4.conversions[event];
    if (label && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', { send_to: label });
    }
  } catch (e) {}
};
