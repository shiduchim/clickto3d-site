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

  // Silver candlestick, drawn around x=0; y=0 is the top of the cup.
  var S = 'fill="url(#sb-silver)" stroke="#5E646C" stroke-width="0.8"';
  var beads = '';
  for (var bx = -27; bx <= 27; bx += 6) beads += '<circle cx="' + bx + '" cy="171" r="1.6" fill="#D9DDE2"/>';
  var cupBeads = '';
  for (var cx = -16; cx <= 16; cx += 4) cupBeads += '<circle cx="' + cx + '" cy="7" r="1.2" fill="#E9ECEF"/>';
  var candle =
    '<g>' +
    // glow + flame + wick
    '<circle cx="0" cy="-82" r="26" fill="url(#sb-glow)"/>' +
    '<path d="M0,-98 C9,-86 10,-78 0,-72 C-10,-78 -9,-86 0,-98 Z" fill="#E8A33D"/>' +
    '<path d="M0,-88 C4,-82 4,-77 0,-74 C-4,-77 -4,-82 0,-88 Z" fill="#F6D37A"/>' +
    '<line x1="0" y1="-73" x2="0" y2="-66" stroke="#E6E6E6" stroke-width="1.5"/>' +
    // candle
    '<rect x="-7" y="-66" width="14" height="68" rx="1.5" fill="#F4F4F4" stroke="#D0D4DA" stroke-width="1.5"/>' +
    // scalloped drip cup
    '<path d="M-22,1 Q-20,14 -8,17 L8,17 Q20,14 22,1 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="1" rx="22" ry="3.5" ' + S + '/>' + cupBeads +
    // neck + knob
    '<rect x="-4" y="17" width="8" height="5" ' + S + '/>' +
    '<ellipse cx="0" cy="27" rx="9" ry="5.5" ' + S + '/>' +
    // upper stem
    '<path d="M-3,32 L-2.5,70 L2.5,70 L3,32 Z" ' + S + '/>' +
    // urn ornament with rings
    '<ellipse cx="0" cy="71" rx="6" ry="2" ' + S + '/>' +
    '<path d="M-3,73 C-15,79 -15,95 -3,101 L3,101 C15,95 15,79 3,73 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="87" rx="13" ry="2.5" ' + S + '/>' +
    '<ellipse cx="0" cy="102" rx="6" ry="2" ' + S + '/>' +
    // lower stem with ring
    '<path d="M-2.5,104 L-3.5,132 L3.5,132 L2.5,104 Z" ' + S + '/>' +
    '<ellipse cx="0" cy="117" rx="7" ry="3" ' + S + '/>' +
    // collar + bell base + foot
    '<ellipse cx="0" cy="134" rx="10" ry="3.5" ' + S + '/>' +
    '<path d="M-8,136 C-9,152 -24,158 -30,165 L30,165 C24,158 9,152 8,136 Z" ' + S + '/>' +
    '<rect x="-33" y="165" width="66" height="7" rx="2" ' + S + '/>' + beads +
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
