/* I4 Group — GA4 + Яндекс.Метрика и цели.
   Идентификаторы берутся из data-атрибутов самого тега:
   <script src="assets/analytics.js" data-ga4="G-..." data-ym="0000" defer></script>
   Своя загрузка без inline-кода, чтобы не ослаблять CSP через 'unsafe-inline'. */
(function () {
  var tag = document.currentScript || (function () {
    var all = document.getElementsByTagName('script');
    for (var i = all.length - 1; i >= 0; i--) {
      if ((all[i].src || '').indexOf('analytics.js') !== -1) return all[i];
    }
    return null;
  })();
  var GA = (tag && tag.getAttribute('data-ga4')) || '';
  var YM = (tag && tag.getAttribute('data-ym')) || '';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (GA) {
    window.gtag = window.gtag || gtag;
    gtag('js', new Date());
    gtag('config', GA, { anonymize_ip: true });
    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA);
    document.head.appendChild(gs);
  }

  if (YM) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.a = window.ym.a || [];
    var ms = document.createElement('script');
    ms.async = true;
    ms.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(ms);
    window.ym(Number(YM), 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true
    });
  }

  function goal(name, params) {
    params = params || {};
    if (GA) gtag('event', name, params);
    if (YM) window.ym(Number(YM), 'reachGoal', name, params);
    if (window.__i4debug) console.log('[i4-analytics]', name, params);
  }
  window.i4goal = goal;

  /* Клик по Telegram и скачивание PDF (в том числе one-pager). */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a,button') : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var track = el.getAttribute('data-track') || '';
    if (/^https?:\/\/(t\.me|telegram\.me)\//i.test(href)) {
      goal('telegram_click', { link_url: href });
    } else if (track === 'onepager' || /\.pdf($|[?#])/i.test(href)) {
      goal('one_pager_download', { file_name: href.split('/').pop().split(/[?#]/)[0] || 'unknown' });
    }
  }, true);

  /* app.js сообщает об успешно отправленной заявке этим событием. */
  window.addEventListener('i4:lead', function (e) {
    goal('generate_lead', { form: (e && e.detail && e.detail.form) || 'application' });
  });
})();
