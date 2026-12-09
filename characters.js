/* Sport Quest — layered SVG characters: blinking, lip-sync mouth, arm poses, moods.
   Each character is built from separate layers (back hair, torso, neck, head, face
   features, accessories, two-segment arms) so every part can move on its own. */
(function () {
  'use strict';

  // Mouth shapes (visemes). Mouth centre ≈ (110, 119) in every character.
  var MOUTHS = {
    smile: 'M101 117 Q110 125 119 117 Q110 121 101 117Z',
    frown: 'M102 123 Q110 116 118 123 Q110 120 102 123Z',
    flat:  'M103 120 Q110 121.5 117 120 Q110 122 103 120Z',
    m:     'M103 120 Q110 121.5 117 120 Q110 122 103 120Z',
    a:     'M100 116 Q110 114 120 116 Q118 131 110 131 Q102 131 100 116Z',
    e:     'M101 117 Q110 115.5 119 117 Q117 125 110 125 Q103 125 101 117Z',
    o:     'M105 119 Q105 112 110 112 Q115 112 115 119 Q115 126 110 126 Q105 126 105 119Z',
    grin:  'M99 115 Q110 118 121 115 Q119 129 110 129 Q101 129 99 115Z'
  };
  var REST = { happy: 'smile', neutral: 'smile', sad: 'frown', surprised: 'o' };

  var EYE_DARK = '#1b1f2a';

  function star(x, y, r, fill) {
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y +
      ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y +
      ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z" fill="' + fill + '"/>';
  }

  var CHARS = {
    ben: {
      skin: '#e2a57c', shade: '#c4855e', brow: '#4a3022',
      sl: [58, 170], sr: [162, 170], armW: 27, handR: 12.5, delts: true,
      upper: null, fore: null, // bare arms (tank top)
      neck: 'M93 122 L93 152 Q110 162 127 152 L127 122Z',
      torso:
        '<path d="M44 300 L48 198 Q48 160 84 150 L136 150 Q172 160 172 198 L176 300Z" fill="#e2a57c"/>' +
        '<path d="M64 300 L66 206 Q66 176 80 152 L93 150 Q110 182 127 150 L140 152 Q154 176 154 206 L156 300Z" fill="#1c222d"/>' +
        '<path d="M80 152 Q66 176 66 206 M140 152 Q154 176 154 206 M93 150 Q110 182 127 150" fill="none" stroke="#ff7a45" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M106 214 L118 214 L111 228 L120 228 L101 252 L106 234 L98 234Z" fill="#ff7a45"/>' +
        // whistle on a cord
        '<path d="M95 152 Q104 186 110 190 Q116 186 125 152" fill="none" stroke="#ffb703" stroke-width="2"/>' +
        '<rect x="103" y="188" width="14" height="9" rx="4" fill="#cfd6e0"/><circle cx="106" cy="192.5" r="2" fill="#7b8494"/>',
      face: '<path d="M68 90 Q68 138 110 140 Q152 138 152 90 Q152 46 110 46 Q68 46 68 90Z" fill="#e2a57c"/>',
      hair:
        // stubble
        '<path d="M70 100 Q74 136 110 139 Q146 136 150 100 Q144 126 110 129 Q76 126 70 100Z" fill="#4a3022" opacity=".22"/>' +
        '<path d="M66 94 Q60 50 104 42 Q152 36 154 92 Q151 72 142 63 Q127 57 110 59 Q90 57 78 65 Q70 74 66 94Z" fill="#4a3022"/>',
      front: '<path d="M67 79 Q110 56 153 79 L153 89 Q110 66 67 89Z" fill="#ff5a36"/>' +
        '<path d="M67 84 Q110 61 153 84" fill="none" stroke="#ffd0bf" stroke-width="1.2" opacity=".6"/>',
      propL: function (x, y) {
        return '<g class="prop"><rect x="' + (x - 22) + '" y="' + (y - 3) + '" width="44" height="6" rx="3" fill="#9aa3b2"/>' +
          '<rect x="' + (x - 30) + '" y="' + (y - 14) + '" width="11" height="28" rx="3.5" fill="#3b4252"/>' +
          '<rect x="' + (x + 19) + '" y="' + (y - 14) + '" width="11" height="28" rx="3.5" fill="#3b4252"/></g>';
      }
    },

    max: {
      skin: '#c98d62', shade: '#a8704a', brow: '#5a3a22',
      sl: [62, 170], sr: [158, 170], armW: 23, handR: 11.5,
      upper: '#1d4ed8', sleeve: 30, fore: null,
      neck: 'M97 122 L97 152 Q110 160 123 152 L123 122Z',
      torso:
        '<path d="M50 300 L54 198 Q56 160 88 151 L132 151 Q164 160 166 198 L170 300Z" fill="#1d4ed8"/>' +
        '<path d="M95 151 Q110 166 125 151Z" fill="#c98d62"/>' +
        '<path d="M92 222 Q101 213 110 222 T128 222" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M92 234 Q101 225 110 234 T128 234" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
        // towel around the neck
        '<path d="M82 150 Q110 176 138 150 L144 160 Q110 192 76 160Z" fill="#fde68a"/>' +
        '<path d="M78 156 L74 250 L94 252 L98 170Z" fill="#fde68a"/><path d="M142 156 L146 250 L126 252 L122 170Z" fill="#fde68a"/>' +
        '<path d="M75 236 L94 238 M75 243 L94 245 M145 236 L126 238 M145 243 L126 245" stroke="#f59e0b" stroke-width="3"/>',
      hair:
        '<path d="M67 96 Q60 48 108 42 Q156 40 153 96 Q150 80 145 72 L138 80 L132 66 L122 76 L114 64 L105 75 L96 64 L88 76 L80 68 Q72 78 67 96Z" fill="#7a5230"/>',
      front:
        '<path d="M66 68 Q110 40 154 68" fill="none" stroke="#0f172a" stroke-width="5"/>' +
        '<ellipse cx="96" cy="58" rx="11" ry="8" fill="#22d3ee" stroke="#0e7490" stroke-width="3"/>' +
        '<ellipse cx="124" cy="58" rx="11" ry="8" fill="#22d3ee" stroke="#0e7490" stroke-width="3"/>' +
        '<path d="M107 58 L113 58" stroke="#0e7490" stroke-width="3"/>' +
        '<ellipse cx="92" cy="55" rx="4" ry="2" fill="#fff" opacity=".7"/><ellipse cx="120" cy="55" rx="4" ry="2" fill="#fff" opacity=".7"/>',
      freckles: true
    },

    lina: {
      skin: '#f3c9a8', shade: '#dba584', brow: '#a8782a', lashes: true, blush: true,
      sl: [66, 170], sr: [154, 170], armW: 20, handR: 10.5,
      upper: '#7c3aed', fore: '#7c3aed', cuff: '#c4b5fd',
      neck: 'M99 122 L99 152 Q110 158 121 152 L121 122Z',
      torso:
        '<path d="M54 300 L58 198 Q60 162 90 152 L130 152 Q160 162 162 198 L166 300Z" fill="#7c3aed"/>' +
        '<path d="M95 134 L125 134 L127 156 Q110 163 93 156Z" fill="#6d28d9"/>' +
        star(84, 214, 5, '#ede9fe') + star(134, 236, 4, '#ede9fe') + star(102, 266, 3.5, '#ede9fe') + star(142, 200, 3, '#ede9fe') + star(116, 196, 2.5, '#ede9fe'),
      back:
        '<g class="pony" style="transform-origin:138px 54px"><path d="M134 50 Q184 54 179 112 Q175 148 151 166 Q166 124 156 96 Q150 76 126 62Z" fill="#e3b448"/>' +
        '<path d="M150 70 Q168 92 162 124" fill="none" stroke="#c4932c" stroke-width="2.5" stroke-linecap="round"/></g>',
      hair:
        '<path d="M67 100 Q57 44 112 42 Q161 44 153 100 Q150 76 138 64 Q124 80 92 76 Q76 78 67 100Z" fill="#e3b448"/>' +
        '<path d="M100 50 Q118 52 134 62" fill="none" stroke="#c4932c" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="138" cy="52" r="5.5" fill="#c4b5fd"/>',
      front:
        '<path d="M66 98 Q61 34 110 34 Q159 34 154 98" fill="none" stroke="#ddd6fe" stroke-width="5"/>' +
        '<circle cx="66" cy="100" r="13" fill="#f5f3ff"/><circle cx="66" cy="100" r="7" fill="none" stroke="#c4b5fd" stroke-width="2.5"/>' +
        '<circle cx="154" cy="100" r="13" fill="#f5f3ff"/><circle cx="154" cy="100" r="7" fill="none" stroke="#c4b5fd" stroke-width="2.5"/>'
    },

    mia: {
      skin: '#8d5a3b', shade: '#6e4329', brow: '#1f1410', lashes: true, blush: true,
      sl: [66, 170], sr: [154, 170], armW: 20, handR: 10.5,
      upper: '#fb7185', sleeve: 26, fore: null, cuff: '#111827', cuffStripe: '#a3e635',
      neck: 'M99 122 L99 152 Q110 158 121 152 L121 122Z',
      torso:
        '<path d="M54 300 L58 198 Q60 162 90 152 L130 152 Q160 162 162 198 L166 300Z" fill="#fb7185"/>' +
        '<path d="M96 152 Q110 168 124 152Z" fill="#8d5a3b"/>' +
        '<path d="M110 206 L115 218 L128 219 L118 227 L122 240 L110 233 L98 240 L102 227 L92 219 L105 218Z" fill="#fff1f2"/>',
      back:
        '<circle cx="74" cy="50" r="20" fill="#1f1410"/><circle cx="62" cy="44" r="11" fill="#1f1410"/><circle cx="76" cy="33" r="11" fill="#1f1410"/>' +
        '<circle cx="146" cy="50" r="20" fill="#1f1410"/><circle cx="158" cy="44" r="11" fill="#1f1410"/><circle cx="144" cy="33" r="11" fill="#1f1410"/>' +
        '<path d="M66 46 Q74 40 82 46 M138 46 Q146 40 154 46" fill="none" stroke="#3a2a22" stroke-width="2" stroke-linecap="round"/>',
      hair:
        '<path d="M67 98 Q59 50 110 46 Q161 50 153 98 Q150 76 132 68 Q110 74 86 68 Q72 76 67 98Z" fill="#1f1410"/>' +
        '<path d="M80 64 Q96 56 110 60 M114 58 Q130 56 142 66" fill="none" stroke="#3a2a22" stroke-width="2" stroke-linecap="round"/>',
      front:
        '<circle cx="69" cy="112" r="5" fill="none" stroke="#fbbf24" stroke-width="2.2"/><circle cx="151" cy="112" r="5" fill="none" stroke="#fbbf24" stroke-width="2.2"/>'
    }
  };

  function arm(side, c) {
    var p = side === 'l' ? c.sl : c.sr, sx = p[0], sy = p[1];
    var ey = sy + 56, hy = ey + 58, w = c.armW, fw = w - 3;
    var up = c.upper || c.skin, fo = c.fore || c.skin;
    var s = '<g class="arm arm-' + side + '" style="transform-origin:' + sx + 'px ' + sy + 'px">';
    if (c.delts) s += '<circle cx="' + sx + '" cy="' + (sy + 4) + '" r="' + (w / 2 + 3) + '" fill="' + c.skin + '"/>';
    s += '<path d="M' + sx + ' ' + sy + ' L' + sx + ' ' + ey + '" stroke="' + (c.sleeve ? c.skin : up) + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    if (c.sleeve) s += '<path d="M' + sx + ' ' + (sy - 2) + ' L' + sx + ' ' + (sy + c.sleeve) + '" stroke="' + up + '" stroke-width="' + (w + 5) + '" stroke-linecap="round"/>';
    s += '<g class="fore fore-' + side + '" style="transform-origin:' + sx + 'px ' + ey + 'px">';
    s += '<path d="M' + sx + ' ' + ey + ' L' + sx + ' ' + (hy - 9) + '" stroke="' + fo + '" stroke-width="' + fw + '" stroke-linecap="round"/>';
    if (c.cuff) {
      s += '<path d="M' + sx + ' ' + (hy - 24) + ' L' + sx + ' ' + (hy - 10) + '" stroke="' + c.cuff + '" stroke-width="' + (fw + 4) + '"/>';
      if (c.cuffStripe) s += '<path d="M' + sx + ' ' + (hy - 18) + ' L' + sx + ' ' + (hy - 15) + '" stroke="' + c.cuffStripe + '" stroke-width="' + (fw + 4.5) + '"/>';
    }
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
    var s = '<svg class="sq-char" data-char="' + id + '" data-pose="' + (opts.pose || 'idle') + '" data-mood="' + mood + '"' +
      ' viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    s += '<g class="rig">';
    s += c.torso;
    s += '<path d="' + c.neck + '" fill="' + c.skin + '"/>';
    s += '<path d="M' + c.neck.split(' ')[0].slice(1) + ' 128 Q110 146 ' + (220 - +c.neck.split(' ')[0].slice(1)) + ' 128 L' + (220 - +c.neck.split(' ')[0].slice(1)) + ' 122 L' + c.neck.split(' ')[0].slice(1) + ' 122Z" fill="' + c.shade + '" opacity=".55"/>';
    s += '<g class="head" style="transform-origin:110px 140px">';
    s += c.back || '';
    s += '<circle cx="69" cy="98" r="9.5" fill="' + c.skin + '"/><circle cx="151" cy="98" r="9.5" fill="' + c.skin + '"/>';
    s += '<path d="M66 98 Q69 93 72 98 M154 98 Q151 93 148 98" fill="none" stroke="' + c.shade + '" stroke-width="2"/>';
    s += c.face || '<ellipse cx="110" cy="92" rx="41" ry="45" fill="' + c.skin + '"/>';
    s += c.hair;
    s += c.front || '';
    if (c.blush) s += '<ellipse cx="84" cy="110" rx="7" ry="4" fill="#ff6b81" opacity=".28"/><ellipse cx="136" cy="110" rx="7" ry="4" fill="#ff6b81" opacity=".28"/>';
    if (c.freckles) s += '<g fill="' + c.shade + '"><circle cx="82" cy="108" r="1.3"/><circle cx="87" cy="111" r="1.3"/><circle cx="80" cy="113" r="1.3"/><circle cx="138" cy="108" r="1.3"/><circle cx="133" cy="111" r="1.3"/><circle cx="140" cy="113" r="1.3"/></g>';
    s += eyes(c);
    s += '<g class="brows"><path class="brow brow-l" d="M86 82 Q94 77.5 101 81" fill="none" stroke="' + c.brow + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path class="brow brow-r" d="M119 81 Q126 77.5 134 82" fill="none" stroke="' + c.brow + '" stroke-width="3.4" stroke-linecap="round"/></g>';
    s += '<path d="M108 103 Q110.5 108 113 105.5" fill="none" stroke="' + c.shade + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path class="mouth" d="' + MOUTHS[REST[mood] || 'smile'] + '" fill="#5b1d2a" stroke="#5b1d2a" stroke-width="2" stroke-linejoin="round"/>';
    s += '<ellipse class="tongue" cx="110" cy="127.5" rx="6" ry="2.8" fill="#e8616f"/>';
    s += '<path class="teeth" d="M102.5 116.6 Q110 118.2 117.5 116.6 L117 119.6 Q110 120.8 103 119.6Z" fill="#fff"/>';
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
