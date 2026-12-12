// Web Analytics da Vercel: conta visitas sem cookies.
// Desligado com VERCEL_ANALYTICS=0 no .env, fora da Vercel (localhost) e no modo ?nao-contar=1.
(function () {
  var C = window.ORDDY || {};
  if (!C.vercelAnalytics) return;
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:') return;
  var q = new URLSearchParams(location.search).get('nao-contar');
  var desligado = q === '1';
  if (q !== '0' && q !== '1') {
    try { desligado = localStorage.getItem('orddy_nao_contar') === '1'; } catch (e) {}
  }
  if (desligado) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
