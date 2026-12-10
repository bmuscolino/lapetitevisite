// © 2026 La Petite Visite. All rights reserved. See LICENSE.
// Painted DC houses, drawn in SVG with the #wash and #ink filters from _includes/filters.html.
//  - <svg id="scene">                 the home page street (houses, Monument, Capitol, cherry trees)
//  - <div data-portrait="0">          a single painted house, used for "coming soon" cards
(function () {
  var INK = '#2b2b33';

  // One painted rowhouse. roof: turret | mansard | cornice | gable
  function house(x, base, w, h, body, opt) {
    opt = opt || {};
    var top = base - h, fill = '<g filter="url(#wash)">', line = '<g filter="url(#ink)" fill="none" stroke="' + INK + '" stroke-width="2">';
    fill += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="' + body + '"/>';
    line += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '"/>';
    if (opt.roof === 'turret') {
      var t = 'M' + (x + w * .2) + ' ' + top + 'L' + (x + w / 2) + ' ' + (top - w * .75) + 'L' + (x + w * .8) + ' ' + top + 'z';
      fill += '<path d="' + t + '" fill="#8b8f9c"/>'; line += '<path d="' + t + ' M' + (x + w / 2) + ' ' + (top - w * .75) + 'v-10"/>';
    }
    if (opt.roof === 'mansard') {
      var m = 'M' + (x - 4) + ' ' + top + 'L' + (x + 8) + ' ' + (top - 36) + 'H' + (x + w - 8) + 'L' + (x + w + 4) + ' ' + top + 'z';
      fill += '<path d="' + m + '" fill="#5f6577"/>'; line += '<path d="' + m + '"/><rect x="' + (x + w / 2 - 9) + '" y="' + (top - 30) + '" width="18" height="22" fill="#fffdf9"/>';
    }
    if (opt.roof === 'cornice') {
      fill += '<rect x="' + (x - 5) + '" y="' + (top - 14) + '" width="' + (w + 10) + '" height="14" fill="' + (opt.trim || '#f3efe6') + '"/>';
      line += '<rect x="' + (x - 5) + '" y="' + (top - 14) + '" width="' + (w + 10) + '" height="14"/><path d="M' + (x - 5) + ' ' + (top - 6) + 'h' + (w + 10) + '" stroke-dasharray="3 5"/>';
    }
    if (opt.roof === 'gable') {
      var g = 'M' + (x - 6) + ' ' + top + 'L' + (x + w / 2) + ' ' + (top - w * .45) + 'L' + (x + w + 6) + ' ' + top + 'z';
      fill += '<path d="' + g + '" fill="' + (opt.trim || '#6d7486') + '"/>'; line += '<path d="' + g + '"/>';
    }
    var floors = opt.floors || 2, fh = (h - 10) / floors, ww = w * .24, wh = fh * .5;
    for (var f = 0; f < floors; f++) {
      var y = top + 10 + f * fh + fh * .14, ground = f === floors - 1;
      [x + w * .17, x + w * .59].forEach(function (wx, i) {
        if (ground && i === (opt.doorLeft ? 0 : 1)) {
          var dy = base - fh * .74;
          fill += '<rect x="' + wx + '" y="' + dy + '" width="' + ww + '" height="' + (fh * .74) + '" fill="' + (opt.door || INK) + '"/>';
          line += '<path d="M' + wx + ' ' + base + 'V' + (dy + ww / 2) + 'a' + (ww / 2) + ' ' + (ww / 2) + ' 0 0 1 ' + ww + ' 0V' + base + '"/><path d="M' + (wx - 4) + ' ' + (base + 5) + 'h' + (ww + 8) + 'M' + (wx - 8) + ' ' + (base + 10) + 'h' + (ww + 16) + '"/>';
        } else {
          fill += '<rect x="' + wx + '" y="' + y + '" width="' + ww + '" height="' + wh + '" fill="' + (opt.glass || '#dfe9f3') + '"/>';
          if (opt.shutters) fill += '<rect x="' + (wx - 8) + '" y="' + y + '" width="7" height="' + wh + '" fill="' + opt.shutters + '"/><rect x="' + (wx + ww + 1) + '" y="' + y + '" width="7" height="' + wh + '" fill="' + opt.shutters + '"/>';
          line += '<rect x="' + wx + '" y="' + y + '" width="' + ww + '" height="' + wh + '"/><path d="M' + (wx + ww / 2) + ' ' + y + 'v' + wh + 'M' + wx + ' ' + (y + wh / 2) + 'h' + ww + '" stroke-width="1.2"/><path d="M' + (wx - 3) + ' ' + (y - 4) + 'h' + (ww + 6) + '" stroke-width="3"/>';
        }
      });
    }
    return '<g>' + fill + '</g>' + line + '</g></g>';
  }

  function tree(cx, base, r, c) {
    return '<g><path d="M' + cx + ' ' + base + 'v-' + (r * 1.1) + '" stroke="#6b5444" stroke-width="5" filter="url(#ink)"/>' +
      '<g filter="url(#wash)" fill="' + c + '"><circle cx="' + cx + '" cy="' + (base - r * 1.6) + '" r="' + r + '"/><circle cx="' + (cx - r * .7) + '" cy="' + (base - r * 1.3) + '" r="' + (r * .75) + '"/><circle cx="' + (cx + r * .7) + '" cy="' + (base - r * 1.3) + '" r="' + (r * .75) + '"/></g></g>';
  }

  function person(x, base, top, legs, hair, phone) {
    var o = '<g filter="url(#ink)">';
    o += '<path d="M' + (x - 4) + ' ' + base + 'l3-24M' + (x + 4) + ' ' + base + 'l-3-24" stroke="' + legs + '" stroke-width="5" stroke-linecap="round"/>';
    o += '<path d="M' + (x - 9) + ' ' + (base - 22) + 'h18l-2-24h-14z" fill="' + top + '"/>';
    o += '<circle cx="' + x + '" cy="' + (base - 53) + '" r="8" fill="#e8c4a8"/><path d="M' + (x - 9) + ' ' + (base - 54) + 'a9 9 0 0 1 18 0c-4-4-14-4-18 0z" fill="' + hair + '"/>';
    if (phone) o += '<path d="M' + (x + 8) + ' ' + (base - 42) + 'l12-10" stroke="#e8c4a8" stroke-width="4" stroke-linecap="round"/><rect x="' + (x + 18) + '" y="' + (base - 62) + '" width="8" height="13" rx="2" fill="' + INK + '"/>';
    return o + '</g>';
  }

  // Home page street
  var scene = document.getElementById('scene');
  if (scene) {
    var s = '';
    s += '<g filter="url(#wash)"><path d="M300 470l14-400 10-24 10 24 14 400z" fill="#9cc0e3"/></g><path d="M300 470l14-400 10-24 10 24 14 400z" fill="none" stroke="' + INK + '" stroke-width="2" filter="url(#ink)"/>';
    s += '<g transform="translate(90,-34)">';
    s += '<g filter="url(#wash)" fill="#e7eef6"><path d="M620 330h380v140H620z"/><path d="M720 330v-50h180v50z"/><path d="M740 280v-60h140v60z"/><path d="M736 222q74-160 148 0z"/><rect x="800" y="122" width="20" height="22"/></g>';
    s += '<g fill="none" stroke="#24345f" stroke-width="2" filter="url(#ink)"><path d="M620 330h380M720 330v-50h180v50M740 280v-60h140v60M736 222q74-160 148 0M800 122h20v22h-20zM810 122v-18"/>' +
         '<path d="M752 222v58M768 222v58M784 222v58M800 222v58M816 222v58M832 222v58M848 222v58M864 222v58"/><path d="M760 206q50-70 100 0M778 178q32-34 64 0"/><path d="M640 350v120M660 350v120M960 350v120M980 350v120"/></g>';
    s += '</g>';
    s += house(380, 470, 120, 210, '#24345f', { roof:'turret', door:'#3a4f86', glass:'#f6e4a6' });
    s += house(500, 470, 120, 210, '#b8323a', { roof:'turret', door:'#e9e2d3', doorLeft:true });
    s += house(620, 470, 120, 210, '#efc04a', { roof:'turret', door:'#24345f' });
    s += house(150, 470, 110, 180, '#f2b6c6', { roof:'cornice', door:'#24345f', shutters:'#24345f' });
    s += house(260, 470, 110, 196, '#9cc0e3', { roof:'gable', door:'#b8323a', trim:'#5f6577' });
    s += house(740, 470, 120, 186, '#8fae8b', { roof:'mansard', door:'#efc04a', shutters:'#3f5a43' });
    s += '<g filter="url(#wash)"><rect x="870" y="390" width="90" height="80" fill="#9cc0e3"/></g><g filter="url(#ink)"><path d="M864 390h102l-6 20H870z" fill="#fffdf9" stroke="' + INK + '" stroke-width="2"/>' +
         '<path d="M874 390l-4 20M890 390l-2 20M906 390v20M922 390l2 20M938 390l4 20M954 390l6 20" stroke="' + INK + '" stroke-width="7" opacity=".85"/><rect x="884" y="420" width="34" height="30" fill="#efc04a" stroke="' + INK + '" stroke-width="2"/><rect x="928" y="420" width="22" height="50" fill="#f2b6c6" stroke="' + INK + '" stroke-width="2"/></g>';
    s += '<g filter="url(#ink)"><rect x="112" y="370" width="22" height="100" fill="' + INK + '"/><text x="116" y="392" font-family="Karla, sans-serif" font-weight="700" font-size="18" fill="#fffdf9">M</text></g>';
    s += tree(58, 470, 40, '#f4bccb') + tree(1030, 470, 46, '#f4bccb');
    s += '<g filter="url(#wash)"><path d="M20 470h1060v26H20z" fill="#efe9f2"/></g><path d="M20 471h1060" stroke="' + INK + '" stroke-width="2" filter="url(#ink)"/>';
    s += person(318, 494, '#b8323a', '#24345f', '#7a4b2a', true);
    s += person(590, 494, '#efc04a', '#2b2b33', '#3b2a20', false);
    s += '<g filter="url(#ink)"><path d="M600 470q20 4 26 14" stroke="' + INK + '" stroke-width="1.5" fill="none"/><path d="M618 492v-8h18v8M620 484a4 4 0 0 1 0-8h14l6-4v8z" fill="#b98a5e" stroke="#b98a5e" stroke-width="3" stroke-linejoin="round"/></g>';
    scene.innerHTML = s;
  }

  // Painted placeholder houses for "coming soon" cards, cycling through these looks.
  var LOOKS = [
    ['#efc04a', { roof:'gable', door:'#b8323a', trim:'#6d7486' }, '#f4bccb'],
    ['#8fae8b', { roof:'mansard', door:'#f2b6c6' }, '#f7cfd9'],
    ['#24345f', { roof:'turret', door:'#efc04a', glass:'#f6e4a6' }, '#f7cfd9'],
    ['#f2b6c6', { roof:'cornice', door:'#24345f', shutters:'#24345f' }, '#f4bccb'],
    ['#b8323a', { roof:'turret', door:'#e9e2d3' }, '#f7cfd9']
  ];
  document.querySelectorAll('[data-portrait]').forEach(function (el) {
    var l = LOOKS[(parseInt(el.getAttribute('data-portrait'), 10) || 0) % LOOKS.length];
    el.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 240 280" aria-hidden="true"><g transform="translate(24,40) scale(.8)">' + house(60, 262, 120, 190, l[0], l[1]) + tree(204, 262, 22, l[2]) +
      '<g filter="url(#wash)"><path d="M10 262h220v14H10z" fill="#efe9f2"/></g></g></svg>');
  });
})();
