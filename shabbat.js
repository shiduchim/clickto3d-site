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

  // Classic silver candlestick, drawn around x=0; y=0 is the top of the cup rim.
  var S = 'fill="url(#sb-silver)" stroke="#5E646C" stroke-width="0.8"';
  var candle =
    '<g>' +
    // glow + flame + wick
    '<circle cx="0" cy="-82" r="26" fill="url(#sb-glow)"/>' +
    '<path d="M0,-98 C9,-86 10,-78 0,-72 C-10,-78 -9,-86 0,-98 Z" fill="#E8A33D"/>' +
    '<path d="M0,-88 C4,-82 4,-77 0,-74 C-4,-77 -4,-82 0,-88 Z" fill="#F6D37A"/>' +
    '<line x1="0" y1="-73" x2="0" y2="-66" stroke="#E6E6E6" stroke-width="1.5"/>' +
    // candle
    '<rect x="-7" y="-66" width="14" height="68" rx="1.5" fill="#F4F4F4" stroke="#D0D4DA" stroke-width="1.5"/>' +
    // tulip cup with flat rim
    '<path d="M-15,2 C-15,14 -10,22 -5,25 L5,25 C10,22 15,14 15,2 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="1.5" rx="19" ry="3.5" ' + S + '/>' +
    // short neck and collar
    '<rect x="-4" y="25" width="8" height="3" ' + S + '/>' +
    '<path d="M-4,28 C-8,31 -8,35 -10,39 L10,39 C8,35 8,31 4,28 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="40" rx="11" ry="2.5" ' + S + '/>' +
    // long tapered column
    '<path d="M-10,42 L-4.5,128 L4.5,128 L10,42 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="129" rx="6.5" ry="2" ' + S + '/>' +
    // lower neck
    '<path d="M-5,131 C-6,135 -7,137 -8,139 L8,139 C7,137 6,135 5,131 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="140" rx="9" ry="2" ' + S + '/>' +
    // domed base and stepped round foot
    '<path d="M-9,142 C-12,152 -24,156 -28,160 L28,160 C24,156 12,152 9,142 Z" ' + S + '/>' +
    '<rect x="-31" y="160" width="62" height="5" rx="2" ' + S + '/>' +
    '<rect x="-34" y="165" width="68" height="6" rx="2.5" ' + S + '/>' +
    '</g>';
  var html =
    '<svg width="200" height="286" viewBox="0 0 200 286" aria-hidden="true">' +
    '<defs><linearGradient id="sb-silver" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#7C828B"/><stop offset="0.35" stop-color="#F3F5F7"/>' +
    '<stop offset="0.55" stop-color="#C9CED4"/><stop offset="1" stop-color="#6A7079"/>' +
    '</linearGradient><radialGradient id="sb-glow"><stop offset="0" stop-color="#F6D37A" stop-opacity="0.35"/><stop offset="1" stop-color="#F6D37A" stop-opacity="0"/></radialGradient></defs>' +
    '<g transform="translate(55,110)">' + candle + '</g>' +
    '<g transform="translate(145,110)">' + candle + '</g></svg>' +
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
