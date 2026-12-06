/* Chanukah banner at the top of every page, every year, Israel time and Israel dates.
   Shows from the morning of 24 Kislev (erev Chanukah) until 17:00 on the 8th day.
   The menorah shows the candles lit right now: the count goes up each evening at 17:00 Israel time.
   Lit candles are on the right, as they are placed; the shamash is the raised middle one.
   Preview: ?chanukah=0..8 (number of lit candles). */
(function () {
  var ua = navigator.userAgent || '';
  if (/bot|crawler|spider|slurp|lighthouse|facebookexternalhit/i.test(ua)) return;

  var EVENING_HOUR = 17;   // candle-lighting changeover, Israel time
  var DAY = 24 * 3600 * 1000;

  function israelParts(date, opts, locale) {
    opts.timeZone = 'Asia/Jerusalem';
    var parts = new Intl.DateTimeFormat(locale || 'en-US', opts).formatToParts(date);
    var o = {};
    for (var i = 0; i < parts.length; i++) o[parts[i].type] = parts[i].value;
    return o;
  }
  function hebrewDate(date) {
    var h = israelParts(date, { month: 'long', day: 'numeric' }, 'en-u-ca-hebrew');
    return h.day + ' ' + h.month;
  }

  // Returns { lit, tonight } or null when it is not Chanukah.
  function chanukahState() {
    var m = /[?&]chanukah=([0-8])\b/.exec(location.search);
    if (m) { var n = +m[1]; return { lit: n, tonight: n < 8 ? n + 1 : 0 }; }
    try {
      var now = new Date();
      var hour = parseInt(israelParts(now, { hour: 'numeric', hourCycle: 'h23' }).hour, 10);
      var day = -1;                                    // day of Chanukah (daytime); 0 = erev Chanukah
      if (hebrewDate(now) === '24 Kislev') day = 0;
      for (var off = 0; off < 8 && day < 0; off++) {
        if (hebrewDate(new Date(now.getTime() - off * DAY)) === '25 Kislev') day = off + 1;
      }
      if (day < 0) return null;
      var lit = hour >= EVENING_HOUR ? day + 1 : day;
      if (lit > 8) return null;                        // Chanukah is over
      return { lit: lit, tonight: day < 8 ? day + 1 : 0 };
    } catch (e) { return null; }
  }

  function menorah(lit) {
    var X = [208, 186, 164, 142, 98, 76, 54, 32];       // right to left: lit candles start on the right
    var s = '<svg class="ch-menorah" viewBox="0 0 240 132" aria-hidden="true">' +
      '<g stroke="#DCE6FF" stroke-width="4" stroke-linecap="round" fill="none">' +
      '<line x1="120" y1="30" x2="120" y2="116"/>';
    for (var i = 1; i <= 4; i++) {                      // straight diagonal arms
      s += '<line x1="120" y1="' + (44 + 16 * i) + '" x2="' + (120 + 22 * i) + '" y2="44"/>' +
           '<line x1="120" y1="' + (44 + 16 * i) + '" x2="' + (120 - 22 * i) + '" y2="44"/>';
    }
    s += '</g><path d="M96,126 L144,126 L134,116 L106,116 Z" fill="#DCE6FF"/>';
    function candle(x, top, on) {
      var c = '<rect x="' + (x - 5) + '" y="' + (top + 14) + '" width="10" height="4" rx="1" fill="#DCE6FF"/>' +
              '<rect x="' + (x - 2.5) + '" y="' + top + '" width="5" height="14" rx="1" fill="#FFFFFF"/>';
      if (on) c += '<path d="M' + x + ',' + (top - 14) + ' C' + (x + 5) + ',' + (top - 7) + ' ' + (x + 5) + ',' + (top - 3) + ' ' + x + ',' + (top - 1) +
                   ' C' + (x - 5) + ',' + (top - 3) + ' ' + (x - 5) + ',' + (top - 7) + ' ' + x + ',' + (top - 14) + ' Z" fill="#F5A524"/>' +
                   '<path d="M' + x + ',' + (top - 8) + ' C' + (x + 2) + ',' + (top - 5) + ' ' + (x + 2) + ',' + (top - 3) + ' ' + x + ',' + (top - 2) +
                   ' C' + (x - 2) + ',' + (top - 3) + ' ' + (x - 2) + ',' + (top - 5) + ' ' + x + ',' + (top - 8) + ' Z" fill="#F6D37A"/>';
      return c;
    }
    for (var j = 0; j < 8; j++) s += candle(X[j], 26, j < lit);
    s += candle(120, 12, lit > 0);                     // shamash, raised in the middle
    return s + '</svg>';
  }

  var DREIDEL =
    '<svg class="ch-dreidel" viewBox="0 0 60 80" aria-hidden="true">' +
    '<rect x="25" y="2" width="6" height="13" rx="2" fill="#2A5FC0"/>' +
    '<polygon points="10,18 22,13 48,13 36,18" fill="#6FA0F0"/>' +
    '<rect x="10" y="18" width="26" height="30" fill="#3B82F6"/>' +
    '<polygon points="36,18 48,13 48,43 36,48" fill="#2A5FC0"/>' +
    '<polygon points="10,48 36,48 48,43 26,72" fill="#2A5FC0"/>' +
    '<text x="23" y="40" text-anchor="middle" font-size="18" font-weight="700" fill="#FFFFFF" font-family="Segoe UI,system-ui,sans-serif">נ</text>' +
    '<text x="42.5" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#DCE6FF" font-family="Segoe UI,system-ui,sans-serif">פ</text>' +
    '</svg>';

  function line(st) {
    if (st.tonight === 0) return 'Happy Chanukah! Today is the last day of Chanukah.';
    if (st.lit === 0) return 'Happy Chanukah! Chanukah starts tonight: we light 1 candle.';
    return 'Happy Chanukah! Tonight we light ' + st.tonight + (st.tonight === 1 ? ' candle.' : ' candles.');
  }

  var CSS =
    '#chanukah{background:#1F3A68;color:#FFFFFF;border-bottom:1px solid #16294A}' +
    '#chanukah .ch-in{max-width:1280px;margin:0 auto;padding:10px 32px;display:flex;align-items:center;gap:20px}' +
    "#chanukah .ch-tx{flex:1 1 auto;min-width:0;font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    '#chanukah .ch-h{margin:0;font-size:24px;font-weight:700;line-height:1.2}' +
    '#chanukah .ch-p{margin:4px 0 0;font-size:14px;color:#DCE6FF}' +
    '#chanukah .ch-dreidel{width:42px;height:56px;flex:none}' +
    '#chanukah .ch-menorah{width:190px;height:105px;flex:none}' +
    '@media (max-width:640px){#chanukah .ch-in{padding:8px 16px;gap:12px}#chanukah .ch-h{font-size:20px}' +
    '#chanukah .ch-p{font-size:13px}#chanukah .ch-menorah{width:130px;height:72px}#chanukah .ch-dreidel{width:30px;height:40px}}' +
    '@media (max-width:380px){#chanukah .ch-dreidel{display:none}}';

  function show() {
    var st = chanukahState();
    var old = document.getElementById('chanukah');
    if (!st) { if (old) old.remove(); return; }
    if (!document.getElementById('chanukah-css')) {
      var css = document.createElement('style');
      css.id = 'chanukah-css';
      css.textContent = CSS;
      document.head.appendChild(css);
    }
    var html = '<div class="ch-in"><div class="ch-tx"><p class="ch-h" lang="he" dir="rtl" style="text-align:left">חנוכה שמח</p>' +
      '<p class="ch-p">' + line(st) + '</p></div>' + DREIDEL + menorah(st.lit) + '</div>';
    if (old) { old.innerHTML = html; return; }
    var b = document.createElement('div');
    b.id = 'chanukah';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Chanukah');
    b.innerHTML = html;
    var header = document.querySelector('header');
    if (header) header.parentNode.insertBefore(b, header);   // inside the page frame, above the header
    else document.body.insertBefore(b, document.body.firstChild);
  }

  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show);
  setInterval(show, 60000);
})();
