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

  // Dreidel drawn as crisp vector graphics (SVG). The 3D turn is calculated here, frame by frame,
  // so the letters stay sharp at any size and while it spins. Letters נ ג ה ש.
  var LETTERS = ['נ', 'ג', 'ה', 'ש'];
  var BASE = [84, 112, 176];                                // body colour #5470B0
  var W = 7, TOP = 11, CX = 12, TILT = 0.26, R = W * Math.SQRT2;
  function shade(k) {                                       // k<1 darker, k>1 lighter
    var c = BASE.map(function (v) {
      return Math.round(k <= 1 ? v * k : v + (255 - v) * (k - 1));
    });
    return 'rgb(' + c.join(',') + ')';
  }
  function corner(deg) {                                    // a corner of the square body
    var a = deg * Math.PI / 180;
    return { x: CX + R * Math.sin(a), z: R * Math.cos(a) };
  }
  function f1(n) { return Math.round(n * 100) / 100; }
  // Body: a square block whose four sides curve in together to one point at the bottom.
  var Y0 = 9.5, H = 19;                                     // straight part, total height
  var PROFILE = (function () {                              // [height, width scale] down the side
    var p = [[0, 1], [Y0, 1]], k;
    for (k = 1; k <= 14; k++) {
      var t = k / 14;
      p.push([Y0 + (H - Y0) * t, Math.pow(1 - t * t, 0.62)]);
    }
    return p;
  })();
  function pt(c, q) { return [CX + q[1] * (c.x - CX), TOP + q[0] + q[1] * c.z * TILT]; }
  function drawDreidel(theta) {
    var parts = [], faces = [];
    for (var i = 0; i < 4; i++) {
      var phi = theta + i * 90;                             // direction this side points
      var cos = Math.cos(phi * Math.PI / 180);
      if (cos <= 0.001) continue;                           // facing away
      faces.push({ i: i, phi: phi, cos: cos, a: corner(phi - 45), b: corner(phi + 45) });
    }
    faces.sort(function (p, q) { return p.cos - q.cos; });  // far side first
    var top = [0, 90, 180, 270].map(function (d) { var c = corner(theta + 45 + d); return f1(c.x) + ',' + f1(TOP + c.z * TILT); });
    parts.push('<polygon points="' + top.join(' ') + '" fill="' + shade(1.25) + '" stroke="' + shade(1.25) + '" stroke-width=".3" stroke-linejoin="round"/>');
    faces.forEach(function (f) {
      var light = 0.7 + 0.42 * Math.max(0, Math.cos((f.phi + 35) * Math.PI / 180));
      var col = shade(light);
      var down = PROFILE.map(function (q) { return pt(f.a, q); });
      var up = PROFILE.slice(0, -1).reverse().map(function (q) { return pt(f.b, q); });
      var poly = down.concat(up).map(function (q) { return f1(q[0]) + ',' + f1(q[1]); }).join(' ');
      var ay = f.a.z * TILT, by = f.b.z * TILT;
      var ux = (f.b.x - f.a.x) / (2 * W), uy = (by - ay) / (2 * W);
      var m = 'matrix(' + [ux, uy, 0, 1, (f.a.x + f.b.x) / 2, TOP + (ay + by) / 2].map(f1).join(' ') + ')';
      var t = '<text x="0" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700" ' +
        "font-family=\"'Segoe UI',system-ui,sans-serif\"";
      parts.push('<polygon points="' + poly + '" fill="' + col + '" stroke="' + col + '" stroke-width=".3" stroke-linejoin="round"/>' +
        '<polygon points="' + poly + '" fill="url(#ch-fshade)" stroke="url(#ch-fshade)" stroke-width=".3" stroke-linejoin="round"/>' +
        '<g transform="' + m + '">' +
        t + ' y="7.3" fill="rgba(0,0,0,.3)">' + LETTERS[f.i] + '</text>' +
        t + ' y="6.9" fill="#F5F7FC">' + LETTERS[f.i] + '</text></g>');
    });
    // stem: an ivory round stick with a rounded tip, rising from the middle of the top
    parts.push('<rect x="10.7" y="1.5" width="2.6" height="' + (TOP - 1) + '" rx="1.3" fill="url(#ch-stem)"/>');
    return parts.join('');
  }
  var DREIDEL =
    '<svg class="ch-dr" viewBox="0 0 24 32" role="button" tabindex="0" aria-label="Spin the dreidel">' +
    '<title>Spin the dreidel</title>' +
    '<defs><linearGradient id="ch-stem" x1="0" x2="1"><stop offset="0" stop-color="#C9C0A2"/>' +
    '<stop offset=".45" stop-color="#FBF6E6"/><stop offset="1" stop-color="#D6CDAE"/></linearGradient>' +
    '<linearGradient id="ch-fshade" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#000" stop-opacity="0"/>' +
    '<stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>' +
    '<g class="ch-dg">' + drawDreidel(-14) + '</g></svg>';

  var theta = -14, anim = 0;
  function spin(svg, turns) {
    var g = svg.querySelector('.ch-dg');
    var from = theta, face = Math.floor(Math.random() * 4);   // random letter
    var to = -(Math.ceil(-from / 360) * 360 + 360 * turns + face * 90) - 14;   // land with one letter facing you
    var t0 = 0, dur = 4200;                               // fast start, long slow finish
    cancelAnimationFrame(anim);
    function ease(t) { return 1 - Math.pow(1 - t, 4); }
    function step(ts) {
      if (!t0) t0 = ts;
      var t = Math.min(1, (ts - t0) / dur);
      theta = from + (to - from) * ease(t);
      g.innerHTML = drawDreidel(theta);
      if (t < 1) anim = requestAnimationFrame(step);
    }
    anim = requestAnimationFrame(step);
  }
  function wireDreidel(root) {
    var dr = root.querySelector('.ch-dr');
    if (!dr || dr.wired) return;
    dr.wired = true;
    dr.addEventListener('pointerdown', function (e) {        // reacts at once, also while spinning
      if (e.button === 0) { e.preventDefault(); spin(dr, 4); }
    });
    dr.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spin(dr, 4); }
    });
    setTimeout(function () { spin(dr, 3); }, 400);           // spins as soon as the page opens
  }

  function line() { return 'Happy Chanukah!'; }


  var CSS =
    '#chanukah{background:#1F3A68;color:#FFFFFF;border-bottom:1px solid #16294A}' +
    '#chanukah .ch-in{max-width:1280px;margin:0 auto;padding:10px 32px;display:flex;align-items:center;gap:20px}' +
    "#chanukah .ch-tx{flex:1 1 auto;min-width:0;font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    // Noto Sans Hebrew Black (Google, SIL Open Font License), cut down to the letters of "חנוכה שמח"
    "@font-face{font-family:'ChHe';font-weight:900;src:url(data:font/woff2;base64,d09GMgABAAAAAASgABAAAAAACGQAAARDAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbgRYcOgZgP1NUQVRAAGgRCAqEMINOCxQAATYCJAMkBCAFhEwHIAwHG9oGyAQePtyyP8mEBwlQtVScFdeuGjV3OHNDTtzzP5eqmc8DOCYGLIq52/9+tl1+No05OqxYsOIC2vN5G5ICe6/y7EYbUBehnH9bEYATHhRWFdgQ7ICi+GM6kaSj5BeW1zFyrrdnOW5kTfGPITEaBLHAu3wxdo6zSKIQYIEGojVrzsbDJEaPASqyVFG1PrY+TrI6qFD81voW6QRsc+KLy9L63fpdtiaTjHb5pN51yxdizlnuXYA5u1ZzYffKxZjNJbkRpNKm7pzFiLJfaQLKvONFB7EiF31iK3Y1G1PJ3FFUVVXEo5jaV9Lz/7uPnPSISQDGTcw0XHmeTNTditrpgIMdzaTsmjlzV062sKZv5VxRRf2RTcqKSKJvn8qIOHXnKhHEwYRYzySpo/70L7rc1IJaWHtHe1/7UPtqRYdMLZB5xPoC/p7597S/p/w9+e8x3Q+40fmzKArLoh+NDicwsIn2msAHGJL3gUUU3i+CIqVTDpUDJ7vkcJeUzRtc63pcDqdL3faw7mx0HQiiuNVGZQGr6DmknzwrbfeKKCHqGl0YwjgQFttCut5oHAiyNaAbrQ1GvXHJEy88YxwIBmFrIFDyjbAQ225/WN9/5423jm4y1G3nr27+OcUpDLr3h0JCGGwNBg3jmXA46gwE6hoannqFrQ0YmiFnN8J2YiaiVR9Fq26P8Xzr4a4Nk/LMzEG+uE2bly3bnJL+iKOQg12gPJr/7y4pLJu67tH0SS9dqp9t9g3y5foZ4X8wMaYkpySmOvHBQb5rj5+98sTBsxeP48npqrMeHbPe9nuv59tppYuLM3e1uVry92+raGsf4suIS6nLds303Tp63CV3DG2IS+KWvcPf+nJU9CBfzSJvX/eFcv+Xfvz2JZfWNF697cdHvqub0lsyM15kl8yY0jPrh0d+2lZ/1cXqhXz0l2PzLzv7VaYVPpJRNHpFQfWG6SzufrRbf3yQ724/p8Se80MquYW2tnOd/dJ/s6vql3nZ976c3ued+/GONVX/Pfr/uxLpAbSdJNdBuM+t/f579L+3JTCr1zvEr8Qq1wjmRxmhjNC8/ai4iolqMknCDWI+E0dudrCV/hR+POZo/h7HnJwOFHnbEufFaMUu8PCjXcHNx3aVTK7cLavtGiPZb7cxjR7VTSJyoIhxAmZkF+gM1cYZnZBE/QxUsoTlLKKbheSykG56WUAj8+hjJXNpxAswh2OV+1aykqWsIJUooljC5b0sZjY3vJiVLGQevZniCrxEEsU5xPMrWcIsZAuhGKEHjnpZQ8R4ww14Wc4K5hH6q0kckUQTTUzgmUYRVVRRtBGS2lqaw6pkaHmHkIl7TfQ2MW91sI4WV+8D91iiiSVerWMu7jaJ1VeznCXMp7G3GeWwasfYPWDH2H/a7tEc5lU+t4oeIullCYuIYjExcU9pBVHjiPMLTP8RnAnrIrHojfcKa9et8hAAAAA=) format('woff2')}" +
    "#chanukah .ch-h{display:inline-block;margin:0;font-family:'ChHe','Segoe UI',sans-serif;font-size:44px;font-weight:900;line-height:1.1;text-align:left;white-space:nowrap;color:#FFD54A;text-shadow:0 0 12px rgba(255,200,70,.4)}" +
    '#chanukah .ch-p{margin:2px 0 0;font-size:13px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:#BFD3F2}' +
    // Small dreidel standing on the same floor line as the menorah base
    '#chanukah .ch-menorah{width:190px;height:105px;flex:none}' +
    '#chanukah .ch-dr{flex:none;align-self:flex-end;width:26.4px;height:35.2px;margin:0 -14px 2.3px 0;cursor:pointer;overflow:visible;outline:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none}' +
    '#chanukah .ch-dr:focus-visible{outline:2px solid #DCE6FF;outline-offset:4px;border-radius:4px}' +
    '#chanukah .ch-dg{pointer-events:none}' +   // the drawing changes every frame; the frame around it takes the clicks
    '@media (max-width:640px){#chanukah .ch-in{padding:8px 16px;gap:12px}#chanukah .ch-h{font-size:32px}' +
    '#chanukah .ch-p{font-size:13px}#chanukah .ch-menorah{width:130px;height:72px}#chanukah .ch-dr{width:22px;height:29.3px;margin-bottom:1.1px}}' +
    '@media (max-width:380px){#chanukah .ch-h{font-size:26px}#chanukah .ch-p{font-size:11px;letter-spacing:1.5px;white-space:nowrap}}' +
    '@media (max-width:340px){#chanukah .ch-h{font-size:22px}#chanukah .ch-p{font-size:10px;letter-spacing:1px}#chanukah .ch-menorah{width:118px;height:65px}}';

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
    var html = '<div class="ch-in"><div class="ch-tx"><p class="ch-h" lang="he" dir="rtl">חנוכה שמח</p>' +
      '<p class="ch-p">' + line(st) + '</p></div>' + DREIDEL + menorah(st.lit) + '</div>';
    var key = st.lit + '|' + st.tonight;
    if (old) { if (old.getAttribute('data-k') !== key) { old.setAttribute('data-k', key); old.innerHTML = html; wireDreidel(old); } return; }
    var b = document.createElement('div');
    b.id = 'chanukah';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Chanukah');
    b.innerHTML = html;
    b.setAttribute('data-k', key);
    var header = document.querySelector('header');
    if (header) header.parentNode.insertBefore(b, header);   // inside the page frame, above the header
    else document.body.insertBefore(b, document.body.firstChild);
    wireDreidel(b);
  }

  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show);
  setInterval(show, 60000);
})();
