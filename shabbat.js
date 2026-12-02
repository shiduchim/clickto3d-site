/* Shabbat mode: the site is closed from Friday 12:00 to Saturday 24:00, Israel time.
   Loaded in <head> on every page so nothing flashes before it closes.
   Search-engine crawlers still see the normal page (so Google keeps the real content).
   Preview any time with ?shabbat=1 */
(function () {
  var ua = navigator.userAgent || '';
  if (/bot|crawler|spider|slurp|lighthouse|facebookexternalhit/i.test(ua)) return;
  var force = /[?&]shabbat=1\b/.test(location.search);

  function isShabbat() {
    if (force) return true;
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Jerusalem', weekday: 'short', hour: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var day = '', hour = 0;
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'weekday') day = parts[i].value;
        if (parts[i].type === 'hour') hour = parseInt(parts[i].value, 10);
      }
      return (day === 'Fri' && hour >= 12) || day === 'Sat';
    } catch (e) { return false; }
  }

  var css =
    'html.shabbat body>:not(#shabbat){display:none!important}' +
    '#shabbat{display:none}' +
    'html.shabbat #shabbat{display:flex;position:fixed;inset:0;align-items:center;justify-content:center;flex-direction:column;' +
    'gap:28px;padding:32px;text-align:center;color-scheme:dark;background:#2B2B2B;color:#E6E6E6;' +
    "font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    '#shabbat h1{margin:0;font-size:44px;font-weight:600;letter-spacing:-0.02em}' +
    '#shabbat p{margin:8px 0 0;font-size:17px;color:#A8A8A8}' +
    '@media (max-width:480px){#shabbat h1{font-size:34px!important;white-space:nowrap}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var candle =
    '<g>' +
    '<path d="M0,-22 C7,-12 7,-4 0,0 C-7,-4 -7,-12 0,-22 Z" fill="#E8A33D"/>' +
    '<path d="M0,-12 C3,-7 3,-3 0,-1 C-3,-3 -3,-7 0,-12 Z" fill="#F6D37A"/>' +
    '<line x1="0" y1="0" x2="0" y2="6" stroke="#E6E6E6" stroke-width="2"/>' +
    '<rect x="-8" y="6" width="16" height="62" rx="2" fill="#F4F4F4" stroke="#D0D4DA" stroke-width="2"/>' +
    '<path d="M-18,68 H18 L12,80 H-12 Z" fill="#8EA3CF"/>' +
    '<rect x="-4" y="80" width="8" height="44" fill="#8EA3CF"/>' +
    '<circle cx="0" cy="100" r="7" fill="#8EA3CF"/>' +
    '<path d="M-6,124 H6 L22,140 H-22 Z" fill="#8EA3CF"/>' +
    '</g>';
  var html =
    '<svg width="150" height="170" viewBox="0 0 150 170" aria-hidden="true">' +
    '<g transform="translate(40,26)">' + candle + '</g>' +
    '<g transform="translate(110,26)">' + candle + '</g></svg>' +
    '<div><h1 lang="he" dir="rtl">שבת שלום</h1><p>The site is closed for Shabbat.</p></div>';

  function apply() {
    document.documentElement.classList.toggle('shabbat', isShabbat());
  }
  apply();
  setInterval(apply, 60000);

  function addOverlay() {
    if (document.getElementById('shabbat')) return;
    var d = document.createElement('div');
    d.id = 'shabbat';
    d.setAttribute('role', 'main');
    d.innerHTML = html;
    document.body.appendChild(d);
  }
  if (document.body) addOverlay();
  else document.addEventListener('DOMContentLoaded', addOverlay);
})();
