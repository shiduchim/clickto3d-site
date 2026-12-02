/* Shabbat and Yom Tov mode, Israel time and Israel dates:
   - Shabbat: closed Friday 12:00 to Saturday 24:00.
   - Yom Tov: closed from 12:00 the day before until 24:00 at the end of it.
   - Whole day (00:00-24:00): Chol Hamoed, Purim, Shushan Purim, Tisha B'Av (days work brings no blessing).
   Days melacha is allowed get a white page; Tisha B'Av shows a Western Wall photo.
   Loaded in <head> on every page so nothing flashes before it closes.
   Search-engine crawlers still see the normal page (so Google keeps the real content).
   Preview any time with ?shabbat=1 (Shabbat) or ?shabbat=rh / yk / sukkot / shemini / pesach / shavuot /
   cmsukkot / cmpesach / purim / shushan / tishabav */
(function () {
  var ua = navigator.userAgent || '';
  if (/bot|crawler|spider|slurp|lighthouse|facebookexternalhit/i.test(ua)) return;
  var m = /[?&]shabbat=(1|rh|yk|sukkot|shemini|pesach|shavuot|cmsukkot|cmpesach|purim|shushan|tishabav)\b/.exec(location.search);
  var force = m ? (m[1] === '1' ? 'shabbat' : m[1]) : '';

  // Yom Tov days in Israel (Hebrew calendar): Rosh Hashana (2 days), Yom Kippur,
  // Sukkot, Shemini Atzeret, Pesach first and seventh day, Shavuot.
  var YOM_TOV = { '1 Tishri': 'rh', '2 Tishri': 'rh', '10 Tishri': 'yk', '15 Tishri': 'sukkot',
                  '22 Tishri': 'shemini', '15 Nisan': 'pesach', '21 Nisan': 'pesach', '6 Sivan': 'shavuot' };

  // Whole-day closures (no "from noon the day before").
  var DAYS = { '14 Adar': 'purim', '14 Adar II': 'purim', '15 Adar': 'shushan', '15 Adar II': 'shushan' };
  var d;
  for (d = 16; d <= 21; d++) DAYS[d + ' Tishri'] = 'cmsukkot';   // incl. Hoshana Rabba
  for (d = 16; d <= 20; d++) DAYS[d + ' Nisan'] = 'cmpesach';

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
  function isYomTov(date) { return YOM_TOV[hebrewDate(date)] || ''; }
  function wholeDay(date, weekday) {
    var hd = hebrewDate(date);
    // Tisha B'Av: 9 Av, or Sunday 10 Av when 9 Av falls on Shabbat.
    if ((hd === '9 Av' && weekday !== 'Sat') || (hd === '10 Av' && weekday === 'Sun')) return 'tishabav';
    return DAYS[hd] || '';
  }

  // Returns a key of TEXT ('shabbat', 'rh', 'yk', 'sukkot', ...) or '' (open).
  // Closed from 12:00 the day before until 24:00 at the end of the day, Israel time.
  function closedFor() {
    if (force) return force;
    try {
      var now = new Date();
      var t = israelParts(now, { weekday: 'short', hour: 'numeric', hourCycle: 'h23' });
      var hour = parseInt(t.hour, 10);
      var tomorrow = new Date(now.getTime() + 24 * 3600 * 1000);
      var yt = isYomTov(now) || (hour >= 12 ? isYomTov(tomorrow) : '');
      if (yt) return yt;
      if ((t.weekday === 'Fri' && hour >= 12) || t.weekday === 'Sat') return 'shabbat';
      return wholeDay(now, t.weekday);
    } catch (e) { return ''; }
  }

  var css =
    'html.shabbat body>:not(#shabbat){display:none!important}' +
    '#shabbat{display:none}' +
    'html.shabbat #shabbat{display:flex;position:fixed;inset:0;align-items:center;justify-content:center;flex-direction:column;' +
    'gap:28px;padding:32px;text-align:center;color-scheme:dark;background:#2B2B2B;color:#E6E6E6;' +
    "font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    '#shabbat h1{margin:0;font-size:44px;font-weight:600;letter-spacing:-0.02em}' +
    '#shabbat p{margin:8px 0 0;font-size:17px;color:#A8A8A8}' +
    '@media (max-width:480px){#shabbat h1{font-size:34px!important;white-space:nowrap}}' +
    // Days melacha is allowed (Chol Hamoed, Purim, Tisha B\'Av): plain white page, black text
    'html.shabbat #shabbat.light{background:#FFFFFF;color:#1B1B1B;color-scheme:light}' +
    '#shabbat.light p{color:#5F6368}' +
    '#shabbat .sb-art{display:none}' +
    '#shabbat.candles #sb-candles,#shabbat.mikdash #sb-mikdash{display:block}' +
    // Purim: colourful letters
    '#shabbat-h.purim span span{display:inline-block}' +
    '#shabbat-h.purim{font-size:52px;font-weight:700}' +
    '@media (max-width:480px){#shabbat-h.purim{font-size:38px!important}}' +
    '@media (max-width:360px){#shabbat-h.purim{font-size:31px!important}}';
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
  // Western Wall photo for Tisha B'Av (public domain, Wikimedia Commons:
  // Jerusalem_Western_Wall_BW_3.JPG, cropped to the stones). Loaded only on that day.
  var MIKDASH = '<img id="sb-mikdash" class="sb-art" alt="The Western Wall" width="400" height="148" ' +
    'style="max-width:100%;height:auto;border-radius:4px">';
  var html =
    '<svg id="sb-candles" class="sb-art" width="200" height="286" viewBox="0 0 200 286" aria-hidden="true">' +
    '<defs><linearGradient id="sb-silver" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#7C828B"/><stop offset="0.35" stop-color="#F3F5F7"/>' +
    '<stop offset="0.55" stop-color="#C9CED4"/><stop offset="1" stop-color="#6A7079"/>' +
    '</linearGradient><radialGradient id="sb-glow"><stop offset="0" stop-color="#F6D37A" stop-opacity="0.35"/><stop offset="1" stop-color="#F6D37A" stop-opacity="0"/></radialGradient></defs>' +
    '<g transform="translate(55,110)">' + candle + '</g>' +
    '<g transform="translate(145,110)">' + candle + '</g></svg>' + MIKDASH +
    '<div><h1 lang="he" dir="rtl" id="shabbat-h"></h1><p id="shabbat-p"></p></div>';
  // Days melacha is allowed: white page, black text, no candles.
  var LIGHT = ['cmsukkot', 'cmpesach', 'purim', 'shushan', 'tishabav'];
  var FUN = ['purim', 'shushan'];
  var TEXT = {
    shabbat: ['שבת שלום', 'The site is closed for Shabbat.'],
    rh: ['שנה טובה', 'Shana Tova. The site is closed for Rosh Hashana.'],
    yk: ['גמר חתימה טובה', 'The site is closed for Yom Kippur.'],
    sukkot: ['חג שמח', 'Good Yom Tov. The site is closed for Sukkot.'],
    shemini: ['חג שמח', 'Good Yom Tov. The site is closed for Shemini Atzeret.'],
    pesach: ['חג שמח', 'Good Yom Tov. The site is closed for Pesach.'],
    shavuot: ['חג שמח', 'Good Yom Tov. The site is closed for Shavuot.'],
    cmsukkot: ['מועדים לשמחה', 'Moadim LeSimcha. The site is closed for Chol Hamoed Sukkot.'],
    cmpesach: ['מועדים לשמחה', 'Moadim LeSimcha. The site is closed for Chol Hamoed Pesach.'],
    purim: ['פורים שמח', 'Happy Purim. The site is closed for Purim.'],
    shushan: ['שושן פורים שמח', 'Happy Shushan Purim. The site is closed for Shushan Purim.'],
    tishabav: ['תשעה באב', "The site is closed for Tisha B'Av."]
  };

  var state = '';
  function setText() {
    var h = document.getElementById('shabbat-h');
    if (!h || !state) return;
    var light = LIGHT.indexOf(state) !== -1;
    var box = document.getElementById('shabbat');
    box.className = (light ? 'light' : 'candles') + (state === 'tishabav' ? ' mikdash' : '');
    var fun = FUN.indexOf(state) !== -1;
    h.className = fun ? 'purim' : '';
    if (state === 'tishabav') {
      var img = document.getElementById('sb-mikdash');
      if (img && !img.getAttribute('src')) img.setAttribute('src', '/images/western-wall.jpg');
    }
    if (fun) {
      var cols = ['#E5484D', '#F5A524', '#2BA84A', '#3B82F6', '#8E4EC6', '#E5489C'];
      var txt = TEXT[state][0], out = '';
      // Gentle wobble: small tilt, small up/down; each word kept together.
      var words = txt.split(' '), k = 0;
      for (var w = 0; w < words.length; w++) {
        out += (w ? ' ' : '') + '<span style="white-space:nowrap">';
        for (var i = 0; i < words[w].length; i++) {
          var ch = words[w][i];
          var rot = (k % 2 ? 4 : -4), dy = (k % 2 ? 2 : -2);
          if (ch === 'י') dy = -8;        // small letter: lift it to the top line
          if (ch === 'ן') dy = -2;        // long tail: keep it from dropping further
          out += '<span style="color:' + cols[k % cols.length] + ';transform:translateY(' + dy + 'px) rotate(' + rot + 'deg)">' + ch + '</span>';
          k++;
        }
        out += '</span>';
      }
      h.innerHTML = out;
    } else {
      h.textContent = TEXT[state][0];
    }
    document.getElementById('shabbat-p').textContent = TEXT[state][1];
  }
  function apply() {
    state = closedFor();
    document.documentElement.classList.toggle('shabbat', !!state);
    setText();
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
    setText();
  }
  if (document.body) addOverlay();
  else document.addEventListener('DOMContentLoaded', addOverlay);
})();
