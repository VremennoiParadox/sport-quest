/* Sport Quest — layered SVG characters: blinking, lip-sync mouth, arm poses, moods.
   Each character is built from separate layers (long hair behind the body, torso, neck,
   head, face features, accessories, two-segment arms) so every part can move on its own.
   Looks are drawn from the team's reference photos: Max, Lina, Mia, Ben. */
(function () {
  'use strict';

  // Mouth shapes (visemes). Mouth centre ≈ (110, 119) in every character.
  var MOUTHS = {
    smile: 'M101 117 Q110 125 119 117 Q110 121 101 117Z',
    frown: 'M102 123 Q110 116 118 123 Q110 120 102 123Z',
    m:     'M103 120 Q110 121.5 117 120 Q110 122 103 120Z',
    a:     'M100 116 Q110 114 120 116 Q118 131 110 131 Q102 131 100 116Z',
    e:     'M101 117 Q110 115.5 119 117 Q117 125 110 125 Q103 125 101 117Z',
    o:     'M105 119 Q105 112 110 112 Q115 112 115 119 Q115 126 110 126 Q105 126 105 119Z',
    grin:  'M99 115 Q110 118 121 115 Q119 129 110 129 Q101 129 99 115Z'
  };
  var REST = { happy: 'smile', neutral: 'smile', sad: 'frown', surprised: 'o' };
  var EYE_DARK = '#1b1f2a';
  var TORSO = 'M54 300 L58 198 Q60 162 90 152 L130 152 Q160 162 162 198 L166 300Z';
  var uid = 0; // unique ids for per-instance <pattern>s

  function star(x, y, r, fill) {
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y +
      ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y +
      ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z" fill="' + fill + '"/>';
  }
  function curls(list, fill) {
    return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + fill + '"/>'; }).join('');
  }
  function mirror(list) { return list.map(function (p) { return [220 - p[0], p[1], p[2]]; }); }
  function stripes(id, color, h) {
    return '<defs><pattern id="' + id + '" width="20" height="' + (h * 2) + '" patternUnits="userSpaceOnUse"><rect width="20" height="' + h + '" fill="' + color + '"/></pattern></defs>';
  }

  var LINA_SIDE = [[56, 120, 12], [52, 148, 13], [54, 178, 13], [52, 206, 12], [58, 232, 11], [80, 248, 12]];
  var LINA_LOCKS = [[74, 102, 10], [71, 120, 10], [74, 138, 10], [70, 156, 10], [74, 174, 9.5], [70, 192, 9], [74, 208, 8]];

  var CHARS = {
    // Swimming — short dark hair swept to the side, cream tee, swim goggles round the neck
    max: {
      skin: '#f2c4a5', shade: '#d9a284', brow: '#3b2618', blush: true,
      sl: [60, 170], sr: [160, 170], armW: 24, handR: 11.5,
      sleeve: 30, sleeveColor: '#ece6d4',
      neck: 'M96 122 L96 152 Q110 160 124 152 L124 122Z',
      torso: function () {
        return '<path d="M48 300 L52 196 Q54 158 88 150 L132 150 Q166 158 168 196 L172 300Z" fill="#ece6d4"/>' +
          '<path d="M94 151 Q110 167 126 151Z" fill="#f2c4a5"/>' +
          '<path d="M94 151 Q110 167 126 151" fill="none" stroke="#d6ccb0" stroke-width="4"/>' +
          '<g transform="translate(132 204)" fill="none" stroke="#c7b98f" stroke-width="1.5"><circle r="8"/><path d="M0 0 a1.5 1.5 0 0 1 3 0 a3 3 0 0 1 -6 0 a4.5 4.5 0 0 1 9 0"/></g>' +
          '<path d="M84 151 Q110 184 136 151" fill="none" stroke="#0f172a" stroke-width="3"/>' +
          '<ellipse cx="100" cy="177" rx="9" ry="6.5" fill="#22d3ee" stroke="#0e7490" stroke-width="2.5"/>' +
          '<ellipse cx="120" cy="177" rx="9" ry="6.5" fill="#22d3ee" stroke="#0e7490" stroke-width="2.5"/>' +
          '<path d="M108 177 L112 177" stroke="#0e7490" stroke-width="2.5"/>' +
          '<ellipse cx="97" cy="175" rx="3.5" ry="1.8" fill="#fff" opacity=".7"/><ellipse cx="117" cy="175" rx="3.5" ry="1.8" fill="#fff" opacity=".7"/>';
      },
      hair:
        '<path d="M67 98 Q61 58 84 45 Q108 31 135 41 Q158 52 153 94 Q151 80 146 72 L141 76 Q128 65 112 69 Q95 72 84 84 Q77 90 72 100Z" fill="#3d2a1f"/>' +
        '<path d="M122 45 Q104 54 92 72 M138 50 Q122 58 110 68 M106 40 Q90 48 82 62" fill="none" stroke="#5a3f2e" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M67 98 Q66 88 70 82 L72 102Z M153 94 Q154 86 151 80 L148 98Z" fill="#3d2a1f" opacity=".55"/>'
    },

    // Skating (ice) — long curly dark hair with caramel highlights, star clip, striped zip hoodie, necklaces
    lina: {
      skin: '#ecc19f', shade: '#d29f7e', brow: '#3a2418', lashes: true, blush: true,
      sl: [66, 170], sr: [154, 170], armW: 21, handR: 10.2,
      upper: '#f1f2f4', upStripe: '#a2a8b1', fore: '#f1f2f4', foStripe: '#a2a8b1', stripe: '7 7', cuff: '#a7adb6',
      neck: 'M99 122 L99 152 Q110 158 121 152 L121 122Z',
      behind: '<path d="M60 96 Q56 48 110 38 Q164 48 160 96 L170 236 Q110 262 50 236Z" fill="#4a2c1d"/>' +
        curls(LINA_SIDE.concat(mirror(LINA_SIDE), [[110, 254, 12]]), '#4a2c1d'),
      torso: function (id) {
        return stripes(id, '#a2a8b1', 7) +
          '<path d="M80 158 Q80 138 110 135 Q140 138 140 158 Q110 146 80 158Z" fill="#b7bcc4"/>' +
          '<path d="' + TORSO + '" fill="#f1f2f4"/><path d="' + TORSO + '" fill="url(#' + id + ')"/>' +
          '<path d="M91 168 Q110 175 129 168 L133 300 L87 300Z" fill="#17171d"/>' +
          '<path d="M94 152 Q110 157 126 152 L129 168 Q110 175 91 168Z" fill="#ecc19f"/>' +
          '<path d="M91 168 Q110 175 129 168" fill="none" stroke="#55556a" stroke-width="2.5" stroke-dasharray="2 2"/>' +
          '<path d="M92 154 L87 300 M128 154 L133 300" stroke="#d4d8de" stroke-width="2.5"/>' +
          '<path d="M100 152 Q110 180 120 152" fill="none" stroke="#111" stroke-width="1.4"/>' + star(110, 177, 4.5, '#e5e7eb') +
          '<path d="M97 153 Q110 214 123 153" fill="none" stroke="#111" stroke-width="1.4"/>' +
          '<path d="M110 216 C103 210 104 203 110 206 C116 203 117 210 110 216Z" fill="#7dd3e3"/>';
      },
      hair: '<path d="M68 106 Q60 46 110 42 Q160 46 152 106 Q150 72 130 60 Q118 56 110 62 Q102 56 90 60 Q70 72 68 106Z" fill="#4a2c1d"/>' +
        curls(LINA_LOCKS.concat(mirror(LINA_LOCKS.slice(0, 6))), '#4a2c1d') +
        '<path d="M76 112 q6 8 0 16 q-6 8 0 16 q6 8 0 16 M145 116 q-6 8 0 16 q6 8 0 16 q-6 8 0 16" fill="none" stroke="#c08a4a" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M96 52 Q104 50 110 58 M124 52 Q116 50 110 58" fill="none" stroke="#6b4330" stroke-width="2" stroke-linecap="round"/>',
      front: '<path d="M80 63 L93 54" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>' + star(87, 58, 6.5, '#eef2f7')
    },

    // Skating (roller) — long brown hair with blue front streaks, round glasses, white graphic tee over knit sleeves
    mia: {
      skin: '#f3cdb3', shade: '#d9a98d', brow: '#5a3a28', lashes: true, blush: true,
      sl: [66, 170], sr: [154, 170], armW: 20, handR: 10.2,
      upper: '#363a4e', upStripe: '#4d5269', fore: '#363a4e', foStripe: '#4d5269', stripe: '1.5 2.5',
      sleeve: 30, sleeveColor: '#f5f5f3', cuff: '#1f2937', cuffStripe: '#a3e635',
      neck: 'M99 122 L99 152 Q110 158 121 152 L121 122Z',
      behind: '<path d="M62 92 Q58 42 110 39 Q162 42 158 92 L166 254 Q110 268 54 254Z" fill="#5a3a28"/>' +
        '<path d="M58 206 L54 254 L66 257Z M162 206 L166 254 L154 257Z" fill="#3b5bdb"/>',
      torso: function () {
        var figs = [[88, '#f472b6'], [99, '#facc15'], [110, '#38bdf8'], [121, '#ef4444'], [132, '#a3e635']].map(function (f) {
          return '<circle cx="' + f[0] + '" cy="197" r="3.2" fill="#f1d3c0"/><rect x="' + (f[0] - 3.5) + '" y="201" width="7" height="22" rx="3" fill="' + f[1] + '"/>';
        }).join('');
        return '<path d="' + TORSO + '" fill="#f5f5f3"/>' +
          '<path d="M95 152 Q110 166 125 152Z" fill="#f3cdb3"/>' +
          '<path d="M94 152 Q110 167 126 152" fill="none" stroke="#e1e1dc" stroke-width="4"/>' +
          '<rect x="80" y="186" width="60" height="42" rx="2" fill="#2a2e44"/>' + figs +
          '<rect x="80" y="234" width="36" height="6" rx="1.5" fill="#dc2626"/>';
      },
      hair: '<path d="M67 108 Q60 46 110 43 Q160 46 153 108 Q149 66 110 58 Q71 66 67 108Z" fill="#5a3a28"/>' +
        '<path d="M80 60 Q65 86 65 124 Q65 164 59 206 L71 208 Q77 164 77 124 Q77 90 88 64Z" fill="#3b5bdb"/>' +
        '<path d="M140 60 Q155 86 155 124 Q155 164 161 206 L149 208 Q143 164 143 124 Q143 90 132 64Z" fill="#3b5bdb"/>' +
        '<path d="M104 48 Q108 52 110 58" stroke="#3e271b" stroke-width="2" fill="none"/>',
      over: '<g fill="none" stroke="#2b1f1c" stroke-width="2.8"><circle cx="94" cy="96" r="11.5" fill="rgba(255,255,255,.12)"/><circle cx="126" cy="96" r="11.5" fill="rgba(255,255,255,.12)"/>' +
        '<path d="M105.5 94 Q110 90.5 114.5 94 M82.5 93 L70 90 M137.5 93 L150 90"/></g>'
    },

    // Gym — big curly auburn hair, freckles, maroon-striped long-sleeve, chain, bead bracelets, dumbbell
    ben: {
      skin: '#f1c7a8', shade: '#d8a383', brow: '#7a3e22', blush: true, freckles: true,
      sl: [64, 170], sr: [156, 170], armW: 21, handR: 10.8,
      upper: '#f3ece6', upStripe: '#7a1f35', fore: '#f3ece6', foStripe: '#7a1f35', stripe: '6 6',
      neck: 'M98 122 L98 152 Q110 158 122 152 L122 122Z',
      torso: function (id) {
        return stripes(id, '#7a1f35', 6) +
          '<path d="' + TORSO + '" fill="#f3ece6"/><path d="' + TORSO + '" fill="url(#' + id + ')"/>' +
          '<path d="M95 152 Q110 166 125 152Z" fill="#f1c7a8"/>' +
          '<path d="M94 152 Q110 167 126 152" fill="none" stroke="#7a1f35" stroke-width="5"/>' +
          '<path d="M97 154 Q110 196 123 154" fill="none" stroke="#c3c9d2" stroke-width="1.8" stroke-dasharray="2.2 1.4"/>' +
          '<path d="M110 186 l4 6 l-4 6 l-4 -6Z" fill="#d1d5db"/>';
      },
      back: curls([[72, 82, 15], [66, 102, 11], [80, 58, 17], [99, 42, 19], [122, 40, 19], [143, 54, 17], [153, 78, 15], [155, 100, 11]], '#8b4a2b') +
        curls([[90, 40, 8], [134, 44, 8], [64, 88, 7]], '#6e3820'),
      hair: curls([[80, 66, 13], [96, 57, 14], [114, 55, 14], [131, 60, 13], [145, 71, 12], [88, 66, 9], [105, 64, 9], [122, 65, 9], [138, 70, 8], [70, 92, 9], [150, 92, 9]], '#8b4a2b') +
        '<path d="M84 52 q6 -6 12 0 M104 46 q6 -6 12 0 M124 50 q6 -6 12 0 M92 64 q5 -5 10 0 M114 62 q5 -5 10 0 M136 66 q5 -5 10 0 M64 78 q4 -5 9 -1 M146 78 q5 -4 9 1" fill="none" stroke="#b5693c" stroke-width="2.4" stroke-linecap="round"/>',
      wrist: function (side, x, y, w) {
        var a = x - w / 2 - 1, b = x + w / 2 + 1;
        var beads = function (yy, col) { return '<path d="M' + a + ' ' + yy + ' L' + b + ' ' + yy + '" stroke="' + col + '" stroke-width="3.4" stroke-dasharray="0 3.6" stroke-linecap="round"/>'; };
        return side === 'l'
          ? beads(y - 12, '#3b2a20') + '<path d="M' + a + ' ' + (y - 16.5) + ' L' + b + ' ' + (y - 16.5) + '" stroke="#d97706" stroke-width="2.6" stroke-dasharray="3 1.5"/>'
          : beads(y - 12, '#f8fafc');
      },
      propL: function (x, y) {
        return '<g class="prop"><rect x="' + (x - 22) + '" y="' + (y - 3) + '" width="44" height="6" rx="3" fill="#9aa3b2"/>' +
          '<rect x="' + (x - 30) + '" y="' + (y - 14) + '" width="11" height="28" rx="3.5" fill="#3b4252"/>' +
          '<rect x="' + (x + 19) + '" y="' + (y - 14) + '" width="11" height="28" rx="3.5" fill="#3b4252"/></g>';
      }
    }
  };

  function arm(side, c) {
    var p = side === 'l' ? c.sl : c.sr, sx = p[0], sy = p[1];
    var ey = sy + 56, hy = ey + 58, w = c.armW, fw = w - 3;
    var up = c.upper || c.skin, fo = c.fore || c.skin;
    function seg(y1, y2, col, width, extra) {
      return '<path d="M' + sx + ' ' + y1 + ' L' + sx + ' ' + y2 + '" stroke="' + col + '" stroke-width="' + width + '"' + (extra || '') + '/>';
    }
    var s = '<g class="arm arm-' + side + '" style="transform-origin:' + sx + 'px ' + sy + 'px">';
    s += seg(sy, ey, up, w, ' stroke-linecap="round"');
    if (c.upStripe) s += seg(sy + 2, ey - 2, c.upStripe, w - 1, ' stroke-dasharray="' + c.stripe + '"');
    if (c.sleeve) s += seg(sy - 2, sy + c.sleeve, c.sleeveColor, w + 5, ' stroke-linecap="round"');
    s += '<g class="fore fore-' + side + '" style="transform-origin:' + sx + 'px ' + ey + 'px">';
    s += seg(ey, hy - 9, fo, fw, ' stroke-linecap="round"');
    if (c.foStripe) s += seg(ey + 4, hy - 12, c.foStripe, fw - 1, ' stroke-dasharray="' + c.stripe + '"');
    if (c.cuff) {
      s += seg(hy - 24, hy - 10, c.cuff, fw + 4);
      if (c.cuffStripe) s += seg(hy - 18, hy - 15, c.cuffStripe, fw + 4.5);
    }
    if (c.wrist) s += c.wrist(side, sx, hy, fw);
    var tx = side === 'l' ? sx + c.handR * 0.62 : sx - c.handR * 0.62;
    s += '<circle cx="' + sx + '" cy="' + hy + '" r="' + c.handR + '" fill="' + c.skin + '"/>';
    s += '<ellipse cx="' + tx + '" cy="' + (hy - 4) + '" rx="' + (c.handR * 0.36) + '" ry="' + (c.handR * 0.55) + '" fill="' + c.skin + '" stroke="' + c.shade + '" stroke-width="1.2"/>';
    if (side === 'l' && c.propL) s += c.propL(sx, hy);
    return s + '</g></g>';
  }

  function eyes(c) {
    var lash = function (x, dir) {
      return c.lashes ? '<path d="M' + (x + dir * 4.5) + ' 91.5 L' + (x + dir * 8) + ' 88.5 M' + (x + dir * 2.5) + ' 90.2 L' + (x + dir * 4.5) + ' 86.5" stroke="' + EYE_DARK + '" stroke-width="1.8" stroke-linecap="round"/>' : '';
    };
    return '<g class="eye"><ellipse cx="94" cy="96" rx="5" ry="6.5" fill="' + EYE_DARK + '"/><circle cx="95.8" cy="93.6" r="1.8" fill="#fff"/>' + lash(94, -1) + '</g>' +
      '<g class="eye"><ellipse cx="126" cy="96" rx="5" ry="6.5" fill="' + EYE_DARK + '"/><circle cx="127.8" cy="93.6" r="1.8" fill="#fff"/>' + lash(126, 1) + '</g>';
  }

  function build(id, opts) {
    opts = opts || {};
    var c = CHARS[id];
    var mood = opts.mood || 'happy';
    var nx = +c.neck.split(' ')[0].slice(1); // neck's left x, for the neck shadow
    var s = '<svg class="sq-char" data-char="' + id + '" data-pose="' + (opts.pose || 'idle') + '" data-mood="' + mood + '"' +
      ' viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    s += '<g class="rig">';
    if (c.behind) s += '<g class="head-back" style="transform-origin:110px 140px">' + c.behind + '</g>';
    s += c.torso('sqp' + (++uid));
    s += '<path d="' + c.neck + '" fill="' + c.skin + '"/>';
    s += '<path d="M' + nx + ' 128 Q110 146 ' + (220 - nx) + ' 128 L' + (220 - nx) + ' 122 L' + nx + ' 122Z" fill="' + c.shade + '" opacity=".55"/>';
    s += '<g class="head" style="transform-origin:110px 140px">';
    s += c.back || '';
    s += '<circle cx="69" cy="98" r="9.5" fill="' + c.skin + '"/><circle cx="151" cy="98" r="9.5" fill="' + c.skin + '"/>';
    s += '<path d="M66 98 Q69 93 72 98 M154 98 Q151 93 148 98" fill="none" stroke="' + c.shade + '" stroke-width="2"/>';
    s += '<ellipse cx="110" cy="92" rx="41" ry="45" fill="' + c.skin + '"/>';
    s += c.hair;
    s += c.front || '';
    if (c.blush) s += '<ellipse cx="84" cy="110" rx="7" ry="4" fill="#ff6b81" opacity=".26"/><ellipse cx="136" cy="110" rx="7" ry="4" fill="#ff6b81" opacity=".26"/>';
    if (c.freckles) s += '<g fill="' + c.shade + '"><circle cx="82" cy="106" r="1.3"/><circle cx="87" cy="109" r="1.3"/><circle cx="80" cy="111" r="1.3"/><circle cx="92" cy="107" r="1.1"/><circle cx="138" cy="106" r="1.3"/><circle cx="133" cy="109" r="1.3"/><circle cx="140" cy="111" r="1.3"/><circle cx="128" cy="107" r="1.1"/></g>';
    s += eyes(c);
    s += '<g class="brows"><path class="brow brow-l" d="M86 82 Q94 77.5 101 81" fill="none" stroke="' + c.brow + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path class="brow brow-r" d="M119 81 Q126 77.5 134 82" fill="none" stroke="' + c.brow + '" stroke-width="3.4" stroke-linecap="round"/></g>';
    s += '<path d="M108 103 Q110.5 108 113 105.5" fill="none" stroke="' + c.shade + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path class="mouth" d="' + MOUTHS[REST[mood] || 'smile'] + '" fill="#5b1d2a" stroke="#5b1d2a" stroke-width="2" stroke-linejoin="round"/>';
    s += '<ellipse class="tongue" cx="110" cy="127.5" rx="6" ry="2.8" fill="#e8616f"/>';
    s += '<path class="teeth" d="M102.5 116.6 Q110 118.2 117.5 116.6 L117 119.6 Q110 120.8 103 119.6Z" fill="#fff"/>';
    s += c.over || '';
    s += '</g>';
    s += arm('l', c) + arm('r', c);
    s += '</g></svg>';
    return s;
  }

  function setMouth(el, shape) {
    if (!el) return;
    var m = el.querySelector('.mouth');
    if (m) m.setAttribute('d', MOUTHS[shape] || MOUTHS.smile);
    el.setAttribute('data-mouth', shape);
  }
  function rest(el) { if (el) setMouth(el, REST[el.getAttribute('data-mood')] || 'smile'); }
  function setPose(el, pose) { if (el && pose) el.setAttribute('data-pose', pose); }
  function setMood(el, mood) {
    if (!el || !mood) return;
    el.setAttribute('data-mood', mood);
    if (!el.classList.contains('talking')) rest(el);
  }

  var VA = /[aáàâãäаяæ]/i, VO = /[oóòôõöuúùûüоуюёœ]/i, VE = /[eéèêëiíìîïyэеиыі]/i, LIPS = /[mbpfvмбпфв]/i, LETTER = /[a-zà-ÿа-яё0-9]/i;
  function mouthFor(ch) {
    if (VA.test(ch)) return 'a';
    if (VO.test(ch)) return 'o';
    if (VE.test(ch)) return 'e';
    if (LIPS.test(ch)) return 'm';
    if (LETTER.test(ch)) return 'e';
    return 'm';
  }

  // One shared blink loop for every character on the page (no per-instance timers to clean up).
  function blink(el) {
    el.classList.add('blink');
    setTimeout(function () { el.classList.remove('blink'); }, 130);
  }
  setInterval(function () {
    var now = Date.now();
    var all = document.querySelectorAll('.sq-char');
    for (var i = 0; i < all.length; i++) {
      var el = all[i], next = +el.getAttribute('data-nb') || 0;
      if (!next) { el.setAttribute('data-nb', now + 600 + Math.random() * 2800); continue; }
      if (now < next) continue;
      blink(el);
      if (Math.random() < 0.22) setTimeout(blink.bind(null, el), 280); // occasional double blink
      el.setAttribute('data-nb', now + 2200 + Math.random() * 3800);
    }
  }, 120);

  window.SQChar = { build: build, setPose: setPose, setMood: setMood, setMouth: setMouth, rest: rest, mouthFor: mouthFor };
})();
