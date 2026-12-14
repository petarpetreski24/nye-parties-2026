(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var DATA = (window.PARTIES || []).map(function (p, i) { return Object.assign({ id: i }, p); });
  var HOME = window.HOME || { name: "Silbo" };

  // Map space is in metres around Silbo. SVG y grows downward, so north is negative y.
  var BOUNDS = { x: -2150, y: -1650, w: 4850, h: 3150 };
  var GEO = window.GEO || { river: [], parks: [] };
  // metres per degree around Skopje (flat projection is fine at this scale)
  var M_LAT = 110574, M_LON = 111320 * Math.cos((HOME.lat || 42) * Math.PI / 180);
  var EDGE = 110;            // keep off-map pins this far inside the frame
  var METRES_PER_MIN = 62;   // matches the walk times in the data (≈ 610 m in 10 min)

  var svg = document.getElementById("map");
  var gScenery = document.getElementById("scenery");
  var gRings = document.getElementById("rings");
  var gPins = document.getElementById("pins");
  var card = document.getElementById("card");
  var listEl = document.getElementById("list");

  var state = { search: "", status: { confirmed: true, tba: true }, maxWalk: 999, active: null };
  // On narrow screens start closer in, around Debar Maalo and the centre
  function homeView() {
    var r = svg.getBoundingClientRect();
    if (r.width && r.width < 600) {
      var w = 2600, h = w * (r.height / r.width);
      return { x: 350 - w / 2, y: -100 - h / 2, w: w, h: h };
    }
    return Object.assign({}, BOUNDS);
  }
  var vb = homeView();
  var pins = [];
  var ringLabels = [];

  /* ---------------- helpers ---------------- */
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Catmull-Rom through points -> smooth cubic path
  function smooth(pts, closed) {
    var p = closed ? [pts[pts.length - 1]].concat(pts, [pts[0], pts[1]]) : [pts[0]].concat(pts, [pts[pts.length - 1]]);
    var d = "M" + p[1][0] + "," + p[1][1];
    for (var i = 1; i < p.length - 2; i++) {
      var p0 = p[i - 1], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2];
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + "," + (p1[1] + (p2[1] - p0[1]) / 6) + " " +
        (p2[0] - (p3[0] - p1[0]) / 6) + "," + (p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + "," + p2[1];
    }
    return d + (closed ? "Z" : "");
  }

  function position(p) {
    if (typeof p.lat === "number" && typeof p.lon === "number" && typeof HOME.lat === "number") {
      return { x: (p.lon - HOME.lon) * M_LON, y: -(p.lat - HOME.lat) * M_LAT };
    }
    if (typeof p.x === "number" && typeof p.y === "number") return { x: p.x, y: -p.y };
    var r = (p.bearing || 0) * Math.PI / 180;
    return { x: p.distance * Math.sin(r), y: -p.distance * Math.cos(r) };
  }

  /* ---------------- scenery ---------------- */
  // Real shapes (river, parks) come from data/landmarks.js; landmarks are placed at their real spots.
  function drawScenery() {
    var g = el("g", { filter: "url(#rough)" }, gScenery);

    // Vodno, the mountain to the south (just a hint along the bottom edge)
    var hill = [[-2300, 1700], [-2300, 1420], [-1800, 1340], [-1300, 1300], [-900, 1350], [-400, 1420], [200, 1450],
      [800, 1475], [1500, 1495], [2300, 1505], [2900, 1515], [2900, 1700]];
    el("path", { d: smooth(hill) + "Z", class: "hill-fill" }, g);
    el("path", { d: smooth(hill) + "Z", fill: "url(#hatch)", opacity: ".6" }, g);
    el("path", { d: smooth(hill.slice(1, -1)), class: "sk mid" }, g);
    el("path", { d: "M-1300,1300 V1205 M-1328,1232 H-1272", class: "sk mid" }, g); // Millennium Cross

    // Parks (City Park, the zoo, ...)
    GEO.parks.forEach(function (pts) {
      el("path", { d: smooth(pts, true), class: "park-fill" }, g);
      el("path", { d: smooth(pts, true), class: "sk thin" }, g);
    });
    [[-520, -1180], [-300, -1000], [-60, -1180], [150, -950], [-700, -950], [330, -1180], [420, -560], [560, -420]]
      .forEach(function (t, i) { el("circle", { cx: t[0], cy: t[1], r: 30 + (i % 3) * 8, class: "tree" }, g); });

    // Vardar: ink banks with pale water inside
    if (GEO.river.length) {
      var rd = smooth(GEO.river);
      el("path", { d: rd, class: "river-bank", "stroke-width": "78" }, g);
      el("path", { d: rd, class: "river-fill", "stroke-width": "66" }, g);
    }

    // Stone Bridge, across the river
    el("path", { d: "M1250,385 L1365,275 M1268,405 L1385,295", class: "sk mid" }, g);

    // Macedonia Square with the column
    el("rect", { x: 1075, y: 395, width: 200, height: 170, rx: 10, class: "sk thin" }, g);
    el("path", { d: "M1175,520 V445 M1155,520 H1195 M1167,445 h16", class: "sk mid" }, g);
    el("circle", { cx: 1175, cy: 432, r: 12, class: "sk thin" }, g);

    // Kale fortress
    el("path", { d: "M1180,-30 V-110 h40 v-25 h30 v25 h40 v-25 h30 v25 h40 v-25 h30 v25 h40 V-30 Z", class: "sk mid" }, g);

    // Old Bazaar: dome + minaret
    el("path", { d: "M1560,-120 h170 M1580,-120 v-40 a65,65 0 0 1 130,0 v40 M1645,-225 v-22", class: "sk mid" }, g);
    el("path", { d: "M1770,-120 V-320 l15,-45 l15,45 V-120 M1765,-280 h40", class: "sk mid" }, g);

    // Labels (not filtered, so the text stays crisp)
    var labels = [
      ["DEBAR MAALO", 120, 170, 80, "big"],
      ["Bunjakovec", -560, 230, 70],
      ["Gradski park", -480, -820, 76],
      ["Karposh", -1250, -520, 84],
      ["Taftalidze", -2050, 120, 70],
      ["Kozle", -1750, 700, 72],
      ["Kapishtec", -420, 720, 72],
      ["Centar", 900, 760, 88],
      ["Kale", 1210, -180, 68],
      ["Čaršija", 1600, -400, 72],
      ["Pajko Maalo", 1700, 480, 64],
      ["Madzhir Maalo", 1900, 880, 64],
      ["Vodno", -1150, 1460, 80],
      ["Vardar", -1900, -1180, 76, "water"],
      ["Vardar", 2050, 680, 64, "water"]
    ];
    labels.forEach(function (l) {
      var t = el("text", { x: l[1], y: l[2], "font-size": l[3], class: "place-label " + (l[4] || "") }, gScenery);
      t.textContent = l[0];
    });
  }

  function drawRings() {
    [5, 10, 15, 20, 30].forEach(function (m) {
      var r = m * METRES_PER_MIN;
      el("circle", { cx: 0, cy: 0, r: r, class: "ring" }, gRings);
      var a = 215 * Math.PI / 180; // put the labels south-west, where it is quiet
      var t = el("text", { class: "ring-label", "text-anchor": "middle", dy: "4" }, gRings);
      t.textContent = m + " min";
      ringLabels.push({ t: t, x: r * Math.sin(a), y: -r * Math.cos(a) });
    });
  }

  /* ---------------- pins ---------------- */
  function clampToFrame(x, y) {
    var maxX = BOUNDS.x + BOUNDS.w - EDGE, minX = BOUNDS.x + EDGE;
    var maxY = BOUNDS.y + BOUNDS.h - EDGE, minY = BOUNDS.y + EDGE;
    if (x >= minX && x <= maxX && y >= minY && y <= maxY) return null;
    var t = 1;
    if (x > maxX) t = Math.min(t, maxX / x);
    if (x < minX) t = Math.min(t, minX / x);
    if (y > maxY) t = Math.min(t, maxY / y);
    if (y < minY) t = Math.min(t, minY / y);
    return { x: x * t, y: y * t };
  }

  function drawPins() {
    // Silbo
    var home = el("g", { class: "home" }, gPins);
    home.dataset.x = 0; home.dataset.y = 0;
    el("path", { class: "star", d: "M0,-13 L3.7,-4.2 13,-4 5.8,1.9 8.2,11.5 0,6.3 -8.2,11.5 -5.8,1.9 -13,-4 -3.7,-4.2Z" }, home);
    var hl = el("text", { class: "home-label", x: 15, y: -8 }, home);
    hl.textContent = HOME.name;
    pins.push({ g: home, home: true, x: 0, y: 0, label: hl, w: 50 });

    // TBA first so confirmed pins draw on top
    DATA.slice().sort(function (a, b) {
      return (a.status === "confirmed") - (b.status === "confirmed") || b.distance - a.distance;
    }).forEach(function (p) {
      var pos = position(p);
      var clamped = clampToFrame(pos.x, pos.y);
      var at = clamped || pos;
      var g = el("g", { class: "pin " + p.status, tabindex: "0", role: "button", "aria-label": p.name + ", " + p.walk + " min walk" }, gPins);
      g.dataset.id = p.id;
      el("circle", { class: "hit", r: 14 }, g);
      el("circle", { class: "halo", r: 13 }, g);
      el("circle", { class: "dot", r: p.status === "confirmed" ? 7.5 : 7 }, g);
      if (p.status !== "confirmed") { var q = el("text", { class: "q" }, g); q.textContent = "?"; }
      var label = el("text", { class: "pin-label", x: 13, y: 5 }, g);
      label.textContent = p.name;

      if (clamped) {
        // arrow pointing towards the real spot + distance
        var ang = Math.atan2(pos.y, pos.x);
        var ax = Math.cos(ang), ay = Math.sin(ang);
        el("path", { class: "offmap-arrow", d: "M" + ax * 14 + "," + ay * 14 + " L" + ax * 34 + "," + ay * 34 +
          " M" + (ax * 34 - ax * 8 + ay * 6) + "," + (ay * 34 - ay * 8 - ax * 6) + " L" + ax * 34 + "," + ay * 34 +
          " L" + (ax * 34 - ax * 8 - ay * 6) + "," + (ay * 34 - ay * 8 + ax * 6) }, g);
        var off = el("text", { class: "offmap", x: ax > 0 ? -12 : 12, y: 24, "text-anchor": ax > 0 ? "end" : "start" }, g);
        off.textContent = (p.distance / 1000).toFixed(1) + " km away";
      }

      g.addEventListener("click", function () { if (!dragMoved) select(p.id, true); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(p.id, true); } });
      g.addEventListener("mouseenter", function () { hoverItem(p.id, true); });
      g.addEventListener("mouseleave", function () { hoverItem(p.id, false); });

      pins.push({ g: g, p: p, x: at.x, y: at.y, label: label, w: p.name.length * 8 + 6 });
    });

    // measure real label widths once the hand font is in
    var measure = function () {
      pins.forEach(function (pin) {
        try { var w = pin.label.getComputedTextLength(); if (w > 0) pin.w = w; } catch (e) {}
      });
      render();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure); else measure();
  }

  /* ---------------- view / zoom ---------------- */
  function metresPerPx() {
    var r = svg.getBoundingClientRect();
    return Math.max(vb.w / r.width, vb.h / r.height) || 1;
  }

  function render() {
    svg.setAttribute("viewBox", vb.x + " " + vb.y + " " + vb.w + " " + vb.h);
    var s = metresPerPx();
    var r = svg.getBoundingClientRect();
    // real top-left of the visible area (viewBox is centred by preserveAspectRatio)
    var ox = vb.x + vb.w / 2 - (r.width * s) / 2;
    var oy = vb.y + vb.h / 2 - (r.height * s) / 2;

    var boxes = [];
    var ordered = pins.slice().sort(function (a, b) {
      if (a.home) return -1; if (b.home) return 1;
      var act = (b.p.id === state.active) - (a.p.id === state.active);
      if (act) return act;
      return (b.p.status === "confirmed") - (a.p.status === "confirmed") || a.p.distance - b.p.distance;
    });

    // pins themselves are obstacles for labels
    pins.forEach(function (pin) {
      if (pin.g.classList.contains("hidden")) return;
      var sx = (pin.x - ox) / s, sy = (pin.y - oy) / s;
      pin.sx = sx; pin.sy = sy;
      pin.g.setAttribute("transform", "translate(" + pin.x + "," + pin.y + ") scale(" + s + ")");
      boxes.push([sx - 8, sy - 8, sx + 8, sy + 8]);
      if (pin.home) boxes.push([sx + 12, sy - 26, sx + 16 + pin.w, sy]);
    });

    function hits(b) {
      for (var i = 0; i < boxes.length; i++) {
        var o = boxes[i];
        if (b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) return true;
      }
      return false;
    }

    ordered.forEach(function (pin) {
      if (pin.home || pin.g.classList.contains("hidden")) return;
      var sx = pin.sx, sy = pin.sy, w = pin.w, h = 20;
      var right = [sx + 12, sy - h / 2, sx + 14 + w, sy + h / 2];
      var left = [sx - 14 - w, sy - h / 2, sx - 12, sy + h / 2];
      var force = pin.p.id === state.active;
      var place = null;
      var onScreen = sx > 0 && sx < r.width && sy > 0 && sy < r.height;
      var fitsR = right[2] < r.width - 8, fitsL = left[0] > 8;
      if (!onScreen) place = null;
      else if (force) place = fitsR || !fitsL ? "r" : "l";
      else if (fitsR && !hits(right)) place = "r";
      else if (fitsL && !hits(left)) place = "l";
      if (place === "r") {
        pin.label.setAttribute("x", 13); pin.label.removeAttribute("text-anchor"); boxes.push(right);
      } else if (place === "l") {
        pin.label.setAttribute("x", -13); pin.label.setAttribute("text-anchor", "end"); boxes.push(left);
      }
      pin.label.classList.toggle("off", !place);
    });

    ringLabels.forEach(function (l) {
      l.t.setAttribute("transform", "translate(" + l.x + "," + l.y + ") scale(" + s + ")");
    });
    updateScaleBar(s);
  }

  function updateScaleBar(s) {
    var targetPx = 110, m = targetPx * s;
    var nice = [50, 100, 200, 250, 500, 1000, 2000];
    var pick = nice[0];
    nice.forEach(function (n) { if (n <= m) pick = n; });
    document.getElementById("scaleBar").style.width = (pick / s) + "px";
    document.getElementById("scaleLabel").textContent = pick >= 1000 ? (pick / 1000) + " km" : pick + " m";
  }

  function clampView(v) {
    var minW = 500, maxW = BOUNDS.w * 1.15;
    var ratio = v.h / v.w;
    if (v.w < minW) { v.x += (v.w - minW) / 2; v.y += (v.h - minW * ratio) / 2; v.w = minW; v.h = minW * ratio; }
    if (v.w > maxW) { v.x += (v.w - maxW) / 2; v.y += (v.h - maxW * ratio) / 2; v.w = maxW; v.h = maxW * ratio; }
    // keep some of the map in sight
    var cx = v.x + v.w / 2, cy = v.y + v.h / 2;
    var nx = Math.min(Math.max(cx, BOUNDS.x), BOUNDS.x + BOUNDS.w);
    var ny = Math.min(Math.max(cy, BOUNDS.y), BOUNDS.y + BOUNDS.h);
    v.x += nx - cx; v.y += ny - cy;
    return v;
  }

  function zoomAt(factor, px, py) {
    // px/py in map units; factor < 1 zooms in
    var nv = { x: px - (px - vb.x) * factor, y: py - (py - vb.y) * factor, w: vb.w * factor, h: vb.h * factor };
    vb = clampView(nv);
    render();
  }

  function toMap(clientX, clientY) {
    var pt = svg.createSVGPoint();
    pt.x = clientX; pt.y = clientY;
    var m = svg.getScreenCTM();
    return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
  }

  var anim = null;
  function flyTo(target) {
    if (anim) cancelAnimationFrame(anim);
    var from = Object.assign({}, vb), t0 = performance.now(), dur = 420;
    target = clampView(target);
    function step(now) {
      var k = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      vb = { x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e,
        w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e };
      render();
      if (k < 1) anim = requestAnimationFrame(step);
    }
    anim = requestAnimationFrame(step);
  }

  function centreOn(x, y, w) {
    var ratio = vb.h / vb.w;
    w = Math.min(vb.w, w || 1800);
    flyTo({ x: x - w / 2, y: y - (w * ratio) / 2, w: w, h: w * ratio });
  }

  // wheel zoom
  svg.addEventListener("wheel", function (e) {
    e.preventDefault();
    var p = toMap(e.clientX, e.clientY);
    zoomAt(Math.pow(1.0015, e.deltaY), p.x, p.y);
  }, { passive: false });

  // drag + pinch
  var pointers = {}, dragMoved = false, last = null, pinchDist = 0;
  svg.addEventListener("pointerdown", function (e) {
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    dragMoved = false;
    last = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  window.addEventListener("pointermove", function (e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist) {
        var mid = toMap((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomAt(pinchDist / d, mid.x, mid.y);
      }
      pinchDist = d; dragMoved = true;
      return;
    }
    var dx = e.clientX - last.x, dy = e.clientY - last.y;
    if (!dragMoved && Math.hypot(dx, dy) < 4) return;
    if (!dragMoved && svg.setPointerCapture) { try { svg.setPointerCapture(e.pointerId); } catch (err) {} }
    dragMoved = true;
    svg.classList.add("dragging");
    var s = metresPerPx();
    vb = clampView({ x: vb.x - dx * s, y: vb.y - dy * s, w: vb.w, h: vb.h });
    last = { x: e.clientX, y: e.clientY };
    render();
  });
  function endPointer(e) {
    delete pointers[e.pointerId];
    pinchDist = 0;
    svg.classList.remove("dragging");
    if (Object.keys(pointers).length === 1) {
      var id = Object.keys(pointers)[0];
      last = { x: pointers[id].x, y: pointers[id].y };
    }
  }
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);
  svg.addEventListener("click", function (e) {
    if (!dragMoved && !e.target.closest(".pin")) select(null);
  });

  document.getElementById("zoomIn").onclick = function () { zoomAt(0.7, vb.x + vb.w / 2, vb.y + vb.h / 2); };
  document.getElementById("zoomOut").onclick = function () { zoomAt(1 / 0.7, vb.x + vb.w / 2, vb.y + vb.h / 2); };
  document.getElementById("zoomReset").onclick = function () { flyTo(homeView()); };
  window.addEventListener("resize", render);

  /* ---------------- list + card ---------------- */
  function matches(p) {
    if (!state.status[p.status]) return false;
    if (p.walk > state.maxWalk) return false;
    if (!state.search) return true;
    var hay = [p.name, p.area, p.performers, p.music, p.notes].join(" ").toLowerCase();
    return hay.indexOf(state.search) !== -1;
  }

  function timeText(p) {
    if (!p.starts && !p.ends) return "";
    return (p.starts || "?") + (p.ends ? " – " + p.ends : "");
  }

  function priceText(p) {
    if (p.price && /^\d+$/.test(p.price)) return p.price + " MKD" + (p.priceDetails ? " · " + p.priceDetails : "");
    if (p.price) return p.price + (p.priceDetails ? " · " + p.priceDetails : "");
    return p.priceDetails || "";
  }

  function known(v) { return v && !/^(tba|not stated|not listed|not found|none announced|not announced|not named)$/i.test(v.trim()); }

  function renderList() {
    var shown = DATA.filter(matches).sort(function (a, b) { return a.distance - b.distance; });
    var html = "";
    ["confirmed", "tba"].forEach(function (st) {
      var group = shown.filter(function (p) { return p.status === st; });
      if (!group.length) return;
      html += '<li class="group">' + (st === "confirmed" ? "Confirmed" : "TBA, to be added") + " · " + group.length + "</li>";
      group.forEach(function (p) {
        var meta = [p.area, timeText(p)].filter(Boolean).join(" · ");
        var line = st === "confirmed"
          ? [known(p.performers) ? p.performers : "", known(p.music) ? p.music : ""].filter(Boolean).join(" · ")
          : "";
        html += '<li><button class="item ' + p.status + (state.active === p.id ? " active" : "") + '" data-id="' + p.id + '">' +
          '<span class="d"></span><span class="n">' + esc(p.name) + '</span><span class="w">' + p.walk + " min</span>" +
          '<span class="m">' + esc(meta) + "</span>" + (line ? '<span class="p">' + esc(line) + "</span>" : "") +
          "</button></li>";
      });
    });
    listEl.innerHTML = html || '<li class="empty">Nothing matches. Try clearing the filters.</li>';

    // map pins follow the same filters
    var visible = {};
    shown.forEach(function (p) { visible[p.id] = true; });
    pins.forEach(function (pin) { if (!pin.home) pin.g.classList.toggle("hidden", !visible[pin.p.id]); });
    if (state.active != null && !visible[state.active]) select(null);
    render();
  }

  listEl.addEventListener("click", function (e) {
    var b = e.target.closest(".item");
    if (b) select(+b.dataset.id, true);
  });
  listEl.addEventListener("mouseover", function (e) {
    var b = e.target.closest(".item");
    pins.forEach(function (pin) { if (!pin.home) pin.g.classList.toggle("hover", !!b && pin.p.id === +b.dataset.id); });
  });

  function hoverItem(id, on) {
    var b = listEl.querySelector('.item[data-id="' + id + '"]');
    if (b) b.classList.toggle("active", on || state.active === id);
  }

  function select(id, fly) {
    state.active = id;
    pins.forEach(function (pin) {
      if (pin.home) return;
      pin.g.classList.toggle("active", pin.p.id === id);
      if (pin.p.id === id) pin.g.parentNode.appendChild(pin.g); // bring to front
    });
    listEl.querySelectorAll(".item").forEach(function (b) { b.classList.toggle("active", +b.dataset.id === id); });

    if (id == null) { card.hidden = true; render(); return; }
    var p = DATA[id];
    var pin = pins.filter(function (x) { return !x.home && x.p.id === id; })[0];
    showCard(p);
    var b = listEl.querySelector('.item[data-id="' + id + '"]');
    if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (fly && pin) {
      // keep the pin clear of the card in the bottom-left
      centreOn(pin.x - 0, pin.y + 120, Math.min(vb.w, 2200));
    } else render();
  }

  function showCard(p) {
    var rows = [
      ["Walk", p.walk + " min · " + p.distance + " m from " + HOME.name],
      ["When", timeText(p)],
      ["Line-up", p.performers],
      ["Music", p.music],
      ["Price", priceText(p)],
      ["Book", p.reservations]
    ].filter(function (r) { return r[1] && !(p.status === "tba" && /^TBA$/i.test(r[1])); });

    var dl = rows.map(function (r) {
      var v = esc(r[1]);
      if (r[0] === "Book") {
        v = r[1].split("/").map(function (n) {
          n = n.trim();
          return '<a href="tel:' + n.replace(/\s+/g, "") + '">' + esc(n) + "</a>";
        }).join(" / ");
      }
      return "<dt>" + r[0] + "</dt><dd>" + v + "</dd>";
    }).join("");

    var host = "";
    try { host = new URL(p.source).hostname.replace(/^www\./, ""); } catch (e) {}

    card.innerHTML =
      '<button class="close" aria-label="Close">×</button>' +
      '<span class="tag ' + p.status + '">' + (p.status === "confirmed" ? "Confirmed" : "TBA") + "</span>" +
      "<h2>" + esc(p.name) + "</h2>" +
      '<p class="area">' + esc(p.area) + "</p>" +
      "<dl>" + dl + "</dl>" +
      (p.notes ? '<p class="note">' + esc(p.notes) + "</p>" : "") +
      (p.source ? '<a class="src" href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">Source: ' + esc(host || p.source) + " ↗</a>" : "");
    card.hidden = false;
    card.querySelector(".close").onclick = function () { select(null); };
  }

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") select(null); });

  /* ---------------- controls ---------------- */
  document.getElementById("search").addEventListener("input", function (e) {
    state.search = e.target.value.trim().toLowerCase();
    renderList();
  });
  document.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      var st = c.dataset.status;
      state.status[st] = !state.status[st];
      c.classList.toggle("on", state.status[st]);
      c.setAttribute("aria-pressed", state.status[st]);
      renderList();
    });
  });
  document.getElementById("maxWalk").addEventListener("change", function (e) {
    state.maxWalk = +e.target.value;
    renderList();
  });

  /* ---------------- go ---------------- */
  document.getElementById("countConfirmed").textContent = DATA.filter(function (p) { return p.status === "confirmed"; }).length;
  document.getElementById("countTba").textContent = DATA.filter(function (p) { return p.status !== "confirmed"; }).length;

  drawScenery();
  drawRings();
  drawPins();
  renderList();
})();
