/* @ds-bundle: {"format":4,"namespace":"TenX","components":[{"name":"Kicker"},{"name":"Headline"},{"name":"Quote"},{"name":"StatCard"},{"name":"StatGrid"},{"name":"BarChart"},{"name":"PriceCard"},{"name":"Timeline"},{"name":"ImpactChain"},{"name":"Horizon"},{"name":"OrderedActions"},{"name":"PointList"},{"name":"Reflection"},{"name":"LetterTiles"},{"name":"Box"},{"name":"HudShell"},{"name":"NewsCard"},{"name":"LiveBadge"},{"name":"JarvisOrb"},{"name":"Stage"},{"name":"Button"},{"name":"Input"},{"name":"BootScreen"},{"name":"DigitalStorm"},{"name":"ContextScene"},{"name":"Clouds"},{"name":"GlitchText"},{"name":"TypeWriter"},{"name":"CountUp"},{"name":"Reveal"},{"name":"HudReticle"},{"name":"Wordmark"}]} */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }
  /* entrance: class + stagger delay (ms) */
  function rv(animate, delay) {
    if (animate === false) return { cls: '', style: undefined };
    return { cls: 'tx-reveal', style: { '--tx-delay': (delay || 0) + 'ms' } };
  }
  function merge(a, b) { return Object.assign({}, a || {}, b || {}); }

  /* 1. Kicker */
  function Kicker(p) {
    var r = rv(p.animate, 50);
    return h('div', { className: cx('tx-kicker', 'kicker', p.align === 'center' && 'tx-center', r.cls, p.className), style: merge(r.style, p.style) }, p.children);
  }

  /* 2. Headline */
  function Headline(p) {
    var r = rv(p.animate && !p.glitch, 140);
    var kids = p.children != null ? p.children : [p.before, p.highlight != null ? h('b', { key: 'b' }, p.highlight) : null, p.after];
    var head = h('h1', { className: cx('tx-headline', 'display', p.wide && 'tx-wide', p.glitch && 'tx-glitch', r.cls, p.className), style: merge(r.style, p.style) }, kids);
    if (!p.sub) return head;
    var r2 = rv(p.animate, 240);
    return h(React.Fragment, null, head, h('p', { className: cx('tx-sub', 'sub', r2.cls), style: r2.style }, p.sub));
  }

  /* 3. Quote */
  function Quote(p) {
    var r = rv(p.animate, 50);
    var kids = p.children != null ? p.children : [p.before, p.highlight != null ? h('b', { key: 'b' }, p.highlight) : null, p.after];
    return h('figure', { className: cx(r.cls, p.className), style: merge({ margin: 0 }, merge(r.style, p.style)) },
      h('blockquote', { className: 'tx-quote quote', style: { margin: 0 } }, kids),
      p.author ? h('figcaption', { className: 'tx-author author' }, p.author) : null);
  }

  /* 4. StatCard + StatGrid */
  function StatCard(p) {
    var r = rv(p.animate, p.delay || 0);
    return h('div', { className: cx('tx-stat', r.cls, p.className), style: merge(r.style, p.style) },
      h('div', { className: cx('tx-stat-n', 'stat', p.flicker && 'tx-flicker') }, p.value),
      h('div', { className: 'tx-stat-l body' }, p.label));
  }
  function StatGrid(p) {
    var items = p.items || [];
    return h('div', { className: cx('tx-statgrid', p.compact && 'tx-compact', p.className), style: p.style },
      items.map(function (it, i) {
        return h(StatCard, { key: i, value: it.value, label: it.label, delay: 220 + i * 120, animate: p.animate, flicker: p.flicker });
      }));
  }

  /* 5. BarChart */
  function BarChart(p) {
    var data = p.data || [];
    var height = p.height || 240;
    var max = 0;
    data.forEach(function (d) { if (d.value > max) max = d.value; });
    return h('div', { className: cx('tx-chart', p.className), style: merge({ height: height }, p.style), role: 'img', 'aria-label': p.label || 'Gráfico de barras' },
      data.map(function (d, i) {
        var pct = max ? Math.max(4, Math.round((d.value / max) * 62)) : 4;
        return h('div', { key: i, className: 'tx-chart-col' },
          h('div', { className: cx('tx-chart-v', 'meta', p.flicker && 'tx-flicker') }, d.display != null ? d.display : d.value),
          h('div', { className: 'tx-chart-bar', style: { height: pct + '%', animationDelay: (i * 120) + 'ms' } }),
          h('div', { className: 'tx-chart-lb tag' }, d.label));
      }));
  }

  /* 6. PriceCard */
  function PriceCard(p) {
    var r = rv(p.animate, p.delay || 0);
    return h('div', { className: cx('tx-price', p.future && 'tx-future', r.cls, p.className), style: merge(r.style, p.style) },
      h('div', { className: 'tx-price-when meta' }, p.when),
      h('div', { className: cx('tx-price-v', 'price', p.flicker && 'tx-flicker') }, p.price),
      p.text ? h('p', { className: 'tx-price-t small' }, p.text) : null);
  }

  /* 7. Timeline */
  function Timeline(p) {
    return h('div', { className: cx('tx-timeline', p.className), style: p.style },
      (p.items || []).map(function (it, i) {
        var r = rv(p.animate, 220 + i * 120);
        return h('div', { key: i, className: cx('tx-tl', r.cls), style: r.style },
          h('div', { className: 'tx-tl-y' }, it.year),
          h('p', { className: 'tx-tl-t body' }, it.text));
      }));
  }

  /* 8. ImpactChain */
  function ImpactChain(p) {
    return h('div', { className: cx('tx-chain', p.className), style: p.style },
      (p.steps || []).map(function (s, i) {
        var r = rv(p.animate, 220 + i * 120);
        return h('div', { key: i, className: cx('tx-step', r.cls), style: r.style },
          s.tag ? h('div', { className: 'tx-step-tag tag' }, s.tag) : null,
          h('h3', { className: 'tx-step-h card-title' }, s.title),
          s.text ? h('p', { className: 'tx-step-p small' }, s.text) : null);
      }));
  }

  /* 9. Horizon */
  function HorizonSide(s, future, animate, delay) {
    var r = rv(animate, delay);
    return h('div', { className: cx('tx-horizon', future && 'tx-future-side', r.cls), style: r.style },
      h('div', { className: 'tx-horizon-tag tag' }, s.tag),
      h('h3', { className: 'tx-horizon-h card-title' }, s.title),
      s.text ? h('p', { className: 'tx-horizon-p body' }, s.text) : null);
  }
  function Horizon(p) {
    return h('div', { className: cx('tx-horizon-pair', p.className), style: p.style },
      HorizonSide(p.now || {}, false, p.animate, 220),
      HorizonSide(p.future || {}, true, p.animate, 340));
  }

  /* 10. OrderedActions */
  function OrderedActions(p) {
    return h('ol', { className: cx('tx-actions', p.className), style: p.style },
      (p.items || []).map(function (it, i) {
        var r = rv(p.animate, 220 + i * 120);
        return h('li', { key: i, className: cx('tx-action', 'small', r.cls), style: r.style }, it);
      }));
  }

  /* 11. PointList */
  function PointList(p) {
    return h('ul', { className: cx('tx-points', p.className), style: p.style },
      (p.items || []).map(function (it, i) {
        var r = rv(p.animate, 220 + i * 120);
        return h('li', { key: i, className: cx('body', r.cls), style: r.style }, it);
      }));
  }

  /* 12. Reflection */
  function Reflection(p) {
    var r = rv(p.animate, 620);
    return h('div', { className: cx('tx-reflection', r.cls, p.className), style: merge(r.style, p.style) },
      p.label ? h('span', { className: 'tx-reflection-label label-hud' }, p.label) : null,
      p.children);
  }

  /* 13. LetterTiles */
  function LetterTiles(p) {
    var letters = typeof p.letters === 'string' ? p.letters.split('') : (p.letters || []);
    var cols = { gridTemplateColumns: 'repeat(' + (letters.length || 1) + ', 1fr)' };
    return h('div', { className: cx('tx-letters', p.className), style: merge(cols, p.style), role: 'list' },
      letters.map(function (l, i) {
        return h('div', { key: i, role: 'listitem', className: cx('tx-letter', i === p.hot && 'tx-hot') }, l);
      }));
  }

  /* 14. Box */
  function Box(p) {
    var r = rv(p.animate, p.delay || 220);
    return h('div', { className: cx('tx-box', r.cls, p.className), style: merge(r.style, p.style) },
      p.year ? h('div', { className: 'tx-box-y' }, p.year) : null,
      h('p', { className: 'tx-box-p body' }, p.children));
  }

  /* 15. HudShell */
  function HudShell(p) {
    return h('div', { className: cx('tx-hud-wrap', p.className), style: p.style },
      h('div', { className: 'tx-hud' },
        h('div', { className: 'tx-hud-top label-hud' }, h('span', null, p.label), h('span', null, p.meta)),
        h('div', { className: 'tx-hud-body' }, p.children)));
  }

  /* 16. NewsCard + LiveBadge */
  function NewsCard(p) {
    return h('article', { className: cx('tx-news', p.className), style: merge({ '--tx-delay': (p.delay || 0) + 'ms' }, p.style) },
      p.stat ? h('div', { className: 'tx-news-stat stat' }, p.stat) : null,
      h('h3', { className: 'tx-news-h card-title' }, p.title),
      p.text ? h('p', { className: 'tx-news-p body' }, p.text) : null,
      p.meta ? h('div', { className: 'tx-news-meta meta' }, p.meta) : null);
  }
  function LiveBadge(p) {
    return h('span', { className: cx('tx-live', p.className), style: p.style }, p.children != null ? p.children : 'Ao vivo');
  }

  /* ====================== shared motion helpers ====================== */
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  /* rAF loop that runs only while `el` is on screen. Reduced motion: draw still frames, no loop.
     onVis(visible) lets the caller pause its own timers. Returns a cleanup. */
  function startLoop(el, frame, warm, onVis) {
    var raf = 0, running = false, dead = false, io = null;
    function loop(ts) { if (!running) return; frame(ts); raf = requestAnimationFrame(loop); }
    function start() { if (running || dead) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    if (prefersReduced()) {
      for (var i = 0; i < (warm || 1); i++) frame(1500 + i * 16);
      return function () { dead = true; };
    }
    if (window.IntersectionObserver) {
      io = new window.IntersectionObserver(function (es) {
        var vis = es[es.length - 1].isIntersecting;
        if (onVis) onVis(vis);
        if (vis) start(); else stop();
      });
      io.observe(el);
    } else { if (onVis) onVis(true); start(); }
    return function () { dead = true; stop(); if (io) io.disconnect(); };
  }
  /* run fn(visible) when el enters/leaves the viewport; returns cleanup */
  function watchVisible(el, cb) {
    if (!window.IntersectionObserver) { cb(true); return function () {}; }
    var io = new window.IntersectionObserver(function (es) { cb(es[es.length - 1].isIntersecting); });
    io.observe(el);
    return function () { io.disconnect(); };
  }

  /* ====================== 17. JarvisOrb (exact source drawing) ====================== */
  var ORB_LABELS = { idle: 'EM ESPERA', listening: 'OUVINDO', thinking: 'PROCESSANDO', speaking: 'FALANDO' };
  function JarvisOrb(p) {
    var size = p.size || 150;
    var state = p.state || 'idle';
    var canvasRef = React.useRef(null);
    var stateRef = React.useRef({ state: state, audio: p.audioLevel || 0 });
    stateRef.current.state = state;
    stateRef.current.audio = p.audioLevel || 0;

    React.useEffect(function () {
      var c = canvasRef.current;
      if (!c) return undefined;
      var octx = c.getContext('2d');
      var NEURONS = [], SYNAPSES = [], PULSES = [], energy = 0, targetEnergy = 0.15, i, j;
      for (i = 0; i < 190; i++) {
        var th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        var r = 0.68 + Math.random() * 0.32;
        NEURONS.push({
          x: Math.sin(ph) * Math.cos(th) * r * 1.15,
          y: Math.cos(ph) * r * 0.85,
          z: Math.sin(ph) * Math.sin(th) * r,
          ph: Math.random() * Math.PI * 2, sp: 0.5 + Math.random()
        });
      }
      for (i = 0; i < NEURONS.length; i++) for (j = i + 1; j < NEURONS.length; j++) {
        var na = NEURONS[i], nb = NEURONS[j];
        var d = Math.hypot(na.x - nb.x, na.y - nb.y, na.z - nb.z);
        if (d < 0.58 && Math.random() < 0.6) SYNAPSES.push({ a: i, b: j, d: d });
      }
      function firePulse() {
        var s = SYNAPSES[Math.floor(Math.random() * SYNAPSES.length)];
        PULSES.push({ s: s, t: 0, v: 0.02 + Math.random() * 0.04 });
      }
      /* The canvas is 180% of the box (so a hard-working orb never clips); R is scaled back by 1.8 */
      function frame(ts) {
        var dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
        if (!w || !h) return;
        if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
        octx.setTransform(dpr, 0, 0, dpr, 0, 0); octx.clearRect(0, 0, w, h);
        var cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.46 / 1.8, t0 = ts / 1000;
        var st = stateRef.current.state;
        targetEnergy = st === 'speaking' ? (0.5 + stateRef.current.audio * 0.9) : st === 'listening' ? 0.5 : st === 'thinking' ? 0.7 : 0.15;
        energy += (targetEnergy - energy) * 0.08;
        var col = st === 'listening' ? '255,184,77' : '77,232,255';
        var breathe = 1 + Math.sin(t0 * (1.6 + energy * 2.4)) * (0.03 + energy * 0.15) + energy * 0.1;
        var rotY = t0 * (0.35 + energy * 1.5), rotX = Math.sin(t0 * (0.2 + energy * 1.1)) * (0.25 + energy * 0.55);
        if (Math.random() < 0.14 + energy * 0.6) firePulse();
        if (PULSES.length > 100) PULSES.splice(0, PULSES.length - 100);
        var P = NEURONS.map(function (n) {
          var jx = (Math.random() - 0.5) * energy * 0.05, jy = (Math.random() - 0.5) * energy * 0.05, jz = (Math.random() - 0.5) * energy * 0.04;
          var x = n.x * Math.cos(rotY) - n.z * Math.sin(rotY) + jx, z = n.x * Math.sin(rotY) + n.z * Math.cos(rotY) + jz;
          var y = n.y * Math.cos(rotX) - z * Math.sin(rotX) + jy; z = n.y * Math.sin(rotX) + z * Math.cos(rotX);
          var persp = 1 / (1.8 - z * 0.6);
          return { sx: cx + x * R * breathe * persp * 1.5, sy: cy + y * R * breathe * persp * 1.5, z: z, persp: persp,
            glow: 0.5 + 0.5 * Math.sin(t0 * (n.sp * 2 + energy * 3) + n.ph) };
        });
        var halo = octx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3);
        halo.addColorStop(0, 'rgba(' + col + ',' + (0.10 + energy * 0.22) + ')');
        halo.addColorStop(0.7, 'rgba(' + col + ',.03)'); halo.addColorStop(1, 'transparent');
        octx.fillStyle = halo; octx.fillRect(0, 0, w, h);
        var k, s, a, b, depth;
        for (k = 0; k < SYNAPSES.length; k++) {
          s = SYNAPSES[k]; a = P[s.a]; b = P[s.b]; depth = (a.z + b.z) / 2;
          octx.strokeStyle = 'rgba(' + col + ',' + Math.max(0, 0.06 + depth * 0.12 + energy * 0.15) + ')';
          octx.lineWidth = 0.7;
          octx.beginPath(); octx.moveTo(a.sx, a.sy); octx.lineTo(b.sx, b.sy); octx.stroke();
        }
        PULSES = PULSES.filter(function (q) { q.t += q.v * (1 + energy * 2.5); return q.t < 1; });
        for (k = 0; k < PULSES.length; k++) {
          var q = PULSES[k]; a = P[q.s.a]; b = P[q.s.b];
          var px = a.sx + (b.sx - a.sx) * q.t, py = a.sy + (b.sy - a.sy) * q.t;
          octx.beginPath(); octx.arc(px, py, 1.8 + energy * 1.6, 0, 7);
          octx.fillStyle = 'rgba(255,255,255,' + (0.9 * (1 - q.t * 0.5)) + ')';
          octx.shadowColor = 'rgba(' + col + ',1)'; octx.shadowBlur = 9; octx.fill(); octx.shadowBlur = 0;
          octx.strokeStyle = 'rgba(' + col + ',' + (0.35 * (1 - q.t)) + ')'; octx.lineWidth = 1.2;
          octx.beginPath(); octx.moveTo(a.sx, a.sy); octx.lineTo(px, py); octx.stroke();
        }
        for (k = 0; k < P.length; k++) {
          var n2 = P[k];
          var sz = (1 + n2.glow * 1.5 + energy * 1.3) * n2.persp * 1.9;
          octx.beginPath(); octx.arc(n2.sx, n2.sy, sz, 0, 7);
          octx.fillStyle = 'rgba(' + col + ',' + (0.3 + n2.glow * 0.6 + Math.max(0, n2.z) * 0.22) + ')';
          octx.shadowColor = 'rgba(' + col + ',.85)'; octx.shadowBlur = 8 + energy * 12; octx.fill();
        }
        octx.shadowBlur = 0;
      }
      return startLoop(c, frame, 40);
    }, []);

    return h('div', { className: cx('tx-orb', p.className), 'data-state': state, style: p.style },
      h('div', { className: 'tx-orb-box', style: { width: size, height: size, position: 'relative' } },
        h('canvas', { ref: canvasRef, 'aria-hidden': 'true', style: { position: 'absolute', left: '-40%', top: '-40%', width: '180%', height: '180%' } })),
      p.hideLabel ? null : h('div', { className: 'tx-orb-label', role: 'status' }, p.label || ORB_LABELS[state] || ORB_LABELS.idle));
  }

  /* ====================== DigitalStorm (stormLoop + raios) ====================== */
  var STORM_GLYPHS = '01アイウエオ|/\\<>{}[]#$+-=';
  function stormNewDrop(any) {
    var glyph = Math.random() < 0.025;
    return { x: Math.random(), y: any ? Math.random() : -0.05,
      v: 0.22 + Math.random() * 0.85, len: 0.025 + Math.random() * 0.105,
      g: glyph ? STORM_GLYPHS[Math.floor(Math.random() * STORM_GLYPHS.length)] : null,
      o: 0.08 + Math.random() * 0.34, z: 0.25 + Math.random() * 0.75 };
  }
  function stormDropCount(mode, intensity) {
    return mode === 'none' ? 0 : mode === 'clear' ? 45 : (([0, 60, 150, 260][intensity]) != null ? [0, 60, 150, 260][intensity] : 60);
  }
  function stormDrawBolt(sctx, w, h, fx) {
    var x = fx * w, y = 0;
    sctx.save();
    sctx.strokeStyle = 'rgba(210,240,255,.95)';
    sctx.shadowColor = 'rgba(120,200,255,1)'; sctx.shadowBlur = 22; sctx.lineWidth = 2.2;
    sctx.beginPath(); sctx.moveTo(x, y);
    while (y < h * 0.75) {
      x += (Math.random() - 0.5) * w * 0.06; y += h * (0.04 + Math.random() * 0.07);
      sctx.lineTo(x, y);
      if (Math.random() < 0.3) {
        var bx = x, by = y; sctx.moveTo(x, y);
        for (var i = 0; i < 3; i++) { bx += (Math.random() - 0.3) * w * 0.05; by += h * 0.05; sctx.lineTo(bx, by); }
        sctx.moveTo(x, y);
      }
    }
    sctx.stroke(); sctx.restore();
  }
  function DigitalStorm(p) {
    var canvasRef = React.useRef(null), flashRef = React.useRef(null);
    var live = React.useRef({});
    live.current.mode = p.mode || 'rain';
    live.current.intensity = p.intensity == null ? 2 : Math.max(0, Math.min(3, Math.round(p.intensity)));
    live.current.lightning = p.lightning !== false;
    var boltRef = React.useRef(null);

    React.useEffect(function () {
      var c = canvasRef.current, flash = flashRef.current;
      if (!c) return undefined;
      var sctx = c.getContext('2d');
      var STORM = { intensity: 2, mode: 'rain', gust: 0.6, gustTarget: 0.6, nextGust: 0 };
      var drops = [], seeded = '', visible = true, timer = 0, dead = false;
      function seed() {
        var n = stormDropCount(STORM.mode, STORM.intensity);
        while (drops.length < n) drops.push(stormNewDrop(true));
        drops.length = Math.min(drops.length, n);
      }
      function frame() {
        STORM.mode = live.current.mode; STORM.intensity = live.current.intensity;
        var key = STORM.mode + STORM.intensity;
        if (key !== seeded) { seeded = key; seed(); }
        var w = c.clientWidth, h = c.clientHeight;
        if (!w || !h) return;
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
        sctx.clearRect(0, 0, w, h);
        txStormFrame(sctx, w, h, STORM, drops, stormNewDrop, STORM_GLYPHS, performance.now() / 1000);
      }
      /* raio: flash radial + traço (desenhado no próximo quadro, como na fonte) */
      function boltAt(fx) {
        if (!flash || prefersReduced()) return;
        flash.style.setProperty('--fx', fx + '%');
        flash.classList.remove('tx-zap'); void flash.offsetWidth; flash.classList.add('tx-zap');
        stormDrawBolt(sctx, c.width, c.height, fx / 100);
      }
      boltRef.current = boltAt;
      function schedule() {
        var inten = live.current.intensity;
        var gap = [0, 22, 11, 5][inten] || 18;
        timer = setTimeout(function () {
          if (dead) return;
          if (visible && live.current.lightning && live.current.mode !== 'clear' && live.current.intensity > 0) boltAt(15 + Math.random() * 70);
          schedule();
        }, (gap + Math.random() * gap) * 1000);
      }
      schedule();
      var stop = startLoop(c, frame, 3, function (v) { visible = v; });
      return function () { dead = true; clearTimeout(timer); stop(); boltRef.current = null; };
    }, []);

    var lastStrike = React.useRef(p.strike || 0);
    React.useEffect(function () {
      if (p.strike && p.strike !== lastStrike.current) { lastStrike.current = p.strike; if (boltRef.current) boltRef.current(15 + Math.random() * 70); }
    }, [p.strike]);

    return h('div', { className: cx('tx-storm', p.className), style: p.style, 'aria-hidden': 'true' },
      h('canvas', { ref: canvasRef, className: 'tx-storm-canvas' }),
      h('div', { ref: flashRef, className: 'tx-flash' }));
  }

  /* ====================== ContextScene (contextualLoop) ====================== */
  function ContextScene(p) {
    var canvasRef = React.useRef(null);
    var live = React.useRef({ scene: p.scene || 'neural' });
    live.current.scene = p.scene || 'neural';
    React.useEffect(function () {
      var c = canvasRef.current;
      if (!c) return undefined;
      var fx = c.getContext('2d');
      var FX = { scene: '', particles: [], nodes: [], pulse: 0, seed: Math.random() * 999 };
      function setScene(scene) {
        FX.scene = scene; FX.seed = Math.random() * 999; FX.pulse = 0;
        var count = scene === 'orbit' ? 110 : scene === 'neural' ? 46 : scene === 'robotics' ? 32 : 70;
        FX.particles = Array.from({ length: count }, function (_, n) { return { x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8,
          v: 0.15 + Math.random() * 0.8, a: Math.random() * Math.PI * 2, r: 0.5 + Math.random() * 2.2, n: n }; });
        FX.nodes = Array.from({ length: 18 }, function () { return { x: 0.08 + Math.random() * 0.84, y: 0.1 + Math.random() * 0.8, p: Math.random() * 6.28 }; });
      }
      function line(x1, y1, x2, y2, color, width) { fx.beginPath(); fx.moveTo(x1, y1); fx.lineTo(x2, y2); fx.strokeStyle = color; fx.lineWidth = width == null ? 1 : width; fx.stroke(); }
      function frame(ms) {
        if (FX.scene !== live.current.scene) setScene(live.current.scene);
        var w = c.clientWidth, h = c.clientHeight;
        if (!w || !h) return;
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
        var t = ms / 1000;
        fx.clearRect(0, 0, w, h); FX.pulse += 0.008;
        fx.save(); fx.globalCompositeOperation = 'lighter';
        txContextScenes(fx, FX, w, h, t, line);
        fx.restore();
      }
      return startLoop(c, frame, 60);
    }, []);
    return h('canvas', { ref: canvasRef, className: cx('tx-context', p.className), style: p.style, 'aria-hidden': 'true', 'data-scene': p.scene });
  }

  /* ====================== Clouds ====================== */
  function Clouds(p) {
    var variant = p.variant === 'clear' ? 'clear' : 'storm';
    return h('div', { className: cx('tx-clouds', 'tx-clouds-' + variant, p.className), style: p.style, 'aria-hidden': 'true' },
      h('div', { className: 'tx-cloud tx-glow tx-c4' }), h('div', { className: 'tx-cloud tx-c1' }),
      h('div', { className: 'tx-cloud tx-c2' }), h('div', { className: 'tx-cloud tx-c3' }));
  }

  /* ====================== GlitchText ====================== */
  var SCRAM = '█▓▒░<>/\\|01#$+=';
  function GlitchText(p) {
    var Tag = p.as || 'span';
    var ref = React.useRef(null);
    var text = typeof p.children === 'string' ? p.children : null;
    React.useEffect(function () {
      var el = ref.current;
      if (!p.decode || !text || !el || prefersReduced()) return undefined;
      var raf = 0, started = performance.now(), dur = 850, dead = false;
      function frame(now) {
        if (dead) return;
        var q = Math.min(1, (now - started) / dur), reveal = Math.floor(text.length * q);
        el.textContent = text.slice(0, reveal) + Array.from(text.slice(reveal)).map(function (ch) { return ch === ' ' ? ' ' : SCRAM[Math.floor(Math.random() * SCRAM.length)]; }).join('');
        if (q < 1) raf = requestAnimationFrame(frame); else el.textContent = text;
      }
      raf = requestAnimationFrame(frame);
      return function () { dead = true; cancelAnimationFrame(raf); el.textContent = text; };
    }, [p.replay, p.decode, text]);
    return h(Tag, { key: p.replay || 0, ref: ref, className: cx('tx-glitch-text', !p.decode && 'tx-glitch', p.className), style: p.style }, p.children);
  }

  /* ====================== TypeWriter ====================== */
  function TypeWriter(p) {
    var text = String(p.text == null ? '' : p.text).replace(/\s+/g, ' ').trim();
    var step = React.useState(0), n = step[0], setN = step[1];
    var ref = React.useRef(null);
    React.useEffect(function () {
      if (prefersReduced()) { setN(text.length); if (p.onDone) p.onDone(); return undefined; }
      setN(0);
      var i = 0, id = 0, vis = true;
      var off = ref.current ? watchVisible(ref.current, function (v) { vis = v; }) : function () {};
      id = setInterval(function () {
        if (!vis) return;
        i = Math.min(text.length, i + 2); setN(i);
        if (i >= text.length) { clearInterval(id); if (p.onDone) p.onDone(); }
      }, p.speed || 34);
      return function () { clearInterval(id); off(); };
    }, [text, p.replay]);
    return h('div', { ref: ref, className: cx('tx-typed', 'typed', n < text.length && 'tx-typing', p.className), style: p.style, 'aria-label': text }, text.slice(0, n));
  }

  /* ====================== CountUp ====================== */
  function CountUp(p) {
    var ref = React.useRef(null);
    var target = Number(p.value);
    var prefix = p.prefix || '', suffix = p.suffix || '';
    var fmt = function (v) { return prefix + Math.round(v).toLocaleString('pt-BR') + suffix; };
    var st = React.useState(prefersReduced() ? fmt(target) : prefix + '0' + suffix), shown = st[0], setShown = st[1];
    React.useEffect(function () {
      if (!Number.isFinite(target)) return undefined;
      if (prefersReduced()) { setShown(fmt(target)); return undefined; }
      var raf = 0, dead = false, started = false, off = function () {};
      var duration = p.duration || 1250;
      function run() {
        var t0 = performance.now();
        function frame(now) {
          if (dead) return;
          var q = Math.min(1, (now - t0) / duration), ease = 1 - Math.pow(1 - q, 3);
          setShown(fmt(target * ease));
          if (q < 1) raf = requestAnimationFrame(frame);
        }
        setShown(prefix + '0' + suffix); raf = requestAnimationFrame(frame);
      }
      off = ref.current ? watchVisible(ref.current, function (v) { if (v && !started) { started = true; run(); } }) : function () { run(); };
      return function () { dead = true; cancelAnimationFrame(raf); off(); };
    }, [target, prefix, suffix, p.replay, p.duration]);
    return h('span', { ref: ref, className: cx('tx-count', p.big && 'stat', p.flicker && 'tx-flicker', p.className), style: p.style }, shown);
  }

  /* ====================== Reveal ====================== */
  function Reveal(p) {
    var step = p.step == null ? 120 : p.step, start = p.start == null ? 220 : p.start;
    var Tag = p.as || 'div';
    var kids = React.Children.toArray(p.children).map(function (ch, i) {
      var style = { '--tx-delay': (start + i * step) + 'ms' };
      if (React.isValidElement(ch)) {
        return React.cloneElement(ch, { key: ch.key == null ? i : ch.key, className: cx(ch.props.className, 'tx-reveal'), style: merge(ch.props.style, style) });
      }
      return h('span', { key: i, className: 'tx-reveal', style: merge({ display: 'inline-block' }, style) }, ch);
    });
    return h(Tag, { key: p.replay || 0, className: p.className, style: p.style }, kids);
  }

  /* ====================== HudReticle ====================== */
  function svgEl(tag, attrs, kids) { return h.apply(null, [tag, attrs].concat(kids || [])); }
  function HudReticle(p) {
    var size = p.size || 460;
    var state = p.state || 'idle';
    var rootRef = React.useRef(null);
    var vs = React.useState(98.4), pct = vs[0], setPct = vs[1];
    var ps = React.useState(false), paused = ps[0], setPaused = ps[1];
    React.useEffect(function () {
      var el = rootRef.current;
      var off = el ? watchVisible(el, function (v) { setPaused(!v); }) : function () {};
      var id = 0;
      if (!prefersReduced()) {
        id = setInterval(function () { setPct(function (v) { var n = v + (Math.random() - 0.5) * 0.6; return Math.max(96.2, Math.min(99.9, n)); }); }, 1100);
      }
      return function () { clearInterval(id); off(); };
    }, []);
    var C = function (r) { return 2 * Math.PI * r; };
    function rot(cls, r, dash, width, dur, dir, extra) {
      return svgEl('g', { className: 'tx-ret-rot', style: { '--d': dur + 's', '--dir': dir } },
        [svgEl('circle', { className: cls, r: r, fill: 'none', strokeWidth: width, strokeDasharray: dash, strokeLinecap: 'butt' })]);
    }
    var rings = [70, 128, 186, 244, 302, 360].map(function (r) { return svgEl('circle', { key: 'r' + r, className: 'tx-ret-ring', r: r, fill: 'none' }); });
    var spokes = [];
    for (var a = 0; a < 6.28; a += Math.PI / 6) {
      spokes.push(svgEl('line', { key: 's' + a, className: 'tx-ret-spoke', x1: Math.cos(a) * 55, y1: Math.sin(a) * 55, x2: Math.cos(a) * 350, y2: Math.sin(a) * 350 }));
    }
    var r1 = 100, r2 = 150, r3 = 215, r4 = 272, r5 = 330, r6 = 330;
    var corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (q, i) {
      var x = q[0] * 376, y = q[1] * 376;
      return svgEl('path', { key: 'c' + i, className: 'tx-ret-bracket', fill: 'none', d: 'M' + x + ' ' + (y - q[1] * 40) + 'V' + y + 'H' + (x - q[0] * 40) });
    });
    var cards = [['000', 0, -402], ['090', 402, 4], ['180', 0, 412], ['270', -402, 4]].map(function (c) {
      return svgEl('text', { key: 't' + c[0], className: 'tx-ret-label', x: c[1], y: c[2], textAnchor: 'middle' }, [c[0]]);
    });
    var pctTxt = pct.toFixed(1).replace('.', ',') + '%';
    var ro = p.readouts || [
      { pos: 'tl', text: ['ANÁLISE 01 · ', h('b', { key: 'v' }, pctTxt)] },
      { pos: 'tr', text: 'ALVO ▸ 042°' },
      { pos: 'bl', text: 'SINAL ▸ ESTÁVEL' },
      { pos: 'br', text: 'EXEMPLO · DADOS ILUSTRATIVOS' }
    ];
    var core = p.children != null ? p.children : (p.orb ? h(JarvisOrb, { state: state, size: Math.round(size * 0.4), hideLabel: true }) : null);
    return h('div', { ref: rootRef, className: cx('tx-ret', p.className), 'data-state': state, 'data-paused': paused ? '' : undefined, style: merge({ width: size, height: size }, p.style) },
      h('div', { className: 'tx-ret-disc' }),
      svgEl('svg', { className: 'tx-ret-svg', viewBox: '-424 -424 848 848', 'aria-hidden': 'true' }, [
        svgEl('g', { key: 'base' }, rings.concat(spokes)),
        svgEl('g', { key: 'scan', className: 'tx-ret-scan' }, [svgEl('line', { className: 'tx-ret-scanline', x1: -340, y1: 0, x2: 340, y2: 0 })]),
        svgEl('g', { key: 'ticks' }, [
          svgEl('circle', { className: 'tx-ret-tick', r: r5, fill: 'none', strokeWidth: 12, strokeDasharray: '1.6 ' + (C(r5) / 72 - 1.6) }),
          svgEl('circle', { className: 'tx-ret-tick tx-major', r: r6, fill: 'none', strokeWidth: 24, strokeDasharray: '3 ' + (C(r6) / 12 - 3) })
        ]),
        rot('tx-ret-arc', r1, (C(r1) / 6 - 12) + ' 12', 3, 36, 'normal'),
        rot('tx-ret-arc tx-thin', r2, (C(r2) / 4 - 85) + ' 85', 1.5, 24, 'reverse'),
        rot('tx-ret-arc tx-amber', r3, '230 ' + (C(r3) - 230), 4, 14, 'normal'),
        rot('tx-ret-arc tx-seg', r4, (C(r4) / 54 - 7.6) + ' 7.6', 6, 90, 'reverse'),
        svgEl('circle', { key: 'pulse', className: 'tx-ret-pulse', r: 85, fill: 'none' }),
        svgEl('g', { key: 'br' }, corners),
        svgEl('g', { key: 'lb' }, cards)
      ]),
      h('div', { className: 'tx-ret-core' }, core),
      ro.map(function (r, i) { return h('div', { key: i, className: 'tx-ret-readout label-hud tx-' + r.pos }, r.text); }));
  }

  /* ====================== BootScreen ====================== */
  function BootScreen(p) {
    var st = React.useState(!!p.defaultEntered), entered = st[0], setEntered = st[1];
    var isEntered = p.entered != null ? p.entered : entered;
    function go() {
      if (isEntered) return;
      setEntered(true);
      if (p.onEnter) p.onEnter();
    }
    function onKey(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }
    var phase = isEntered ? 'entered' : 'booting';
    return h('div', { className: cx('tx-boot-root', p.className), 'data-phase': phase, 'data-theme': 'dark', style: merge({ height: p.height || 520 }, p.style) },
      h(Stage, { act: 'storm', storm: true, intensity: p.intensity == null ? 2 : p.intensity, lightning: true, clouds: true, height: '100%', style: { position: 'absolute', inset: 0 }, fillScreen: true }),
      h('div', { className: 'tx-boot-slide' }, isEntered ? h('div', { className: 'tx-boot-slide-in' }, p.children) : null),
      h('div', { className: 'tx-boot-orb' },
        h(JarvisOrb, { state: p.orbState || 'idle', size: isEntered ? 150 : 220, label: isEntered ? null : 'DIGA “JARVIS”', className: 'tx-boot-orb-el' })),
      h('div', { className: 'tx-boot' + (isEntered ? ' tx-gone' : ''), role: 'button', tabIndex: isEntered ? -1 : 0, 'aria-hidden': isEntered ? 'true' : undefined, onClick: go, onKeyDown: onKey },
        h('div', null, p.title || 'A TEMPESTADE PERFEITA'),
        h('small', null, p.hint || '▸ clique para entrar…')));
  }

  /* ====================== Wordmark ====================== */
  function Wordmark(p) {
    var Tag = p.as || 'span';
    return h(Tag, { className: cx('tx-wordmark', p.clear && 'tx-clear', p.className), style: merge({ fontSize: p.size || 48 }, p.style), 'aria-label': '10x' },
      '10', h('b', null, 'x'));
  }

  /* ====================== 18. Stage ====================== */
  function Stage(p) {
    var clear = p.act === 'clear';
    var pct = Math.max(0, Math.min(100, p.progress == null ? 0 : p.progress));
    var wantStorm = !!p.storm;
    var mode = p.stormMode || (clear ? 'clear' : 'rain');
    var scene = p.scene || null;
    var showClouds = p.clouds !== false;
    return h('div', {
      className: cx('tx-stage', p.className),
      'data-act': clear ? 'clear' : 'storm',
      'data-theme': clear ? 'light' : 'dark',
      style: merge({ height: p.height || 480 }, p.style)
    },
      h('div', { className: 'tx-stage-grid', 'aria-hidden': 'true' }),
      wantStorm ? h(DigitalStorm, { mode: mode, intensity: p.intensity == null ? 2 : p.intensity, lightning: p.lightning !== false && !clear, strike: p.strike }) : null,
      scene ? h(ContextScene, { scene: scene }) : null,
      showClouds ? h(Clouds, { variant: clear ? 'clear' : 'storm' }) : null,
      clear ? h('div', { className: 'tx-sun', 'aria-hidden': 'true' }) : null,
      clear ? null : h('div', { className: 'tx-stage-vignette', 'aria-hidden': 'true' }),
      h('div', { className: 'tx-stage-scan', 'aria-hidden': 'true' }),
      h('div', { className: 'tx-progress', style: { width: pct + '%' }, 'aria-hidden': 'true' }),
      p.children != null ? h('div', { className: cx('tx-stage-content', p.center && 'tx-center') }, p.children) : null,
      p.slideNumber ? h('div', { className: 'tx-slide-num label-hud', style: { opacity: clear ? 1 : 0.85 } }, p.slideNumber) : null);
  }

function txContextScenes(fx,FX,w,h,t,line){
  if(FX.scene==='neural'){
    FX.nodes.forEach((n,i)=>{n.x+=Math.sin(t*.16+n.p)*.00008;n.y+=Math.cos(t*.13+n.p)*.00006;
      FX.nodes.slice(i+1).forEach(m=>{const dx=(n.x-m.x)*w,dy=(n.y-m.y)*h,d=Math.hypot(dx,dy);if(d<190)line(n.x*w,n.y*h,m.x*w,m.y*h,`rgba(77,232,255,${.085*(1-d/190)})`)});
      const beat=.45+.55*Math.sin(t*(.65+i%4*.11)+n.p);fx.beginPath();fx.arc(n.x*w,n.y*h,1.2+beat*2.2,0,7);fx.fillStyle=`rgba(77,232,255,${.12+beat*.28})`;fx.fill()});
    const active=Math.floor(t*.75+FX.seed)%FX.nodes.length,a=FX.nodes[active];fx.beginPath();fx.arc(a.x*w,a.y*h,8+18*((t*.75)%1),0,7);fx.strokeStyle=`rgba(255,184,77,${.45*(1-(t*.75)%1)})`;fx.stroke();
  }else if(FX.scene==='compute'){
    const gap=58,off=(t*22)%gap;fx.strokeStyle='rgba(77,232,255,.07)';fx.lineWidth=1;
    for(let x=-gap+off;x<w;x+=gap){line(x,0,x,h,'rgba(77,232,255,.055)');if((Math.round(x/gap)+Math.floor(t/3))%5===0){const y=((t*.13+x*.0007)%1)*h;fx.fillStyle='rgba(255,184,77,.45)';fx.fillRect(x-2,y-2,4,4)}}
    for(let y=0;y<h;y+=gap)line(0,y,w,y,'rgba(77,232,255,.045)');
    FX.particles.forEach(p=>{p.x+=p.v*.00022;if(p.x>1)p.x=0;const y=(Math.round(p.y*h/gap)*gap);line(p.x*w-35*p.z,y,p.x*w,y,`rgba(77,232,255,${.08+.22*p.z})`,1+p.z)});
  }else if(FX.scene==='robotics'){
    const cx=w*(.74+Math.sin(t*.1)*.03),cy=h*.51;fx.strokeStyle='rgba(77,232,255,.09)';
    for(let r=70;r<360;r+=58){fx.beginPath();fx.arc(cx,cy,r,0,7);fx.stroke()}
    for(let a=0;a<6.28;a+=Math.PI/6)line(cx+Math.cos(a)*55,cy+Math.sin(a)*55,cx+Math.cos(a)*350,cy+Math.sin(a)*350,'rgba(77,232,255,.06)');
    const scan=(Math.sin(t*.55)+1)/2;line(cx-340,cy-250+scan*500,cx+340,cy-250+scan*500,'rgba(255,184,77,.26)',1.5);
    FX.particles.slice(0,12).forEach((p,i)=>{const a=t*(.08+p.v*.12)+p.a,r=90+i*20;fx.beginPath();fx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.5+p.z,0,7);fx.fillStyle='rgba(77,232,255,.3)';fx.fill()});
  }else if(FX.scene==='orbit'){
    FX.particles.forEach(p=>{p.x-=p.v*.00008*p.z;if(p.x<0){p.x=1;p.y=Math.random()};const tw=.25+.75*Math.abs(Math.sin(t*p.v*2+p.a));fx.beginPath();fx.arc(p.x*w,p.y*h,p.r*p.z,0,7);fx.fillStyle=`rgba(210,240,255,${(.08+.38*p.z)*tw})`;fx.fill()});
    const cx=w*.79,cy=h*.5;for(let i=0;i<4;i++){fx.save();fx.translate(cx,cy);fx.rotate(-.28+i*.16);fx.scale(1,.3+i*.06);fx.beginPath();fx.arc(0,0,100+i*55,0,7);fx.strokeStyle=`rgba(${i===2?'255,184,77':'77,232,255'},${.08+i*.025})`;fx.stroke();fx.restore()}
    const a=t*.13+FX.seed;fx.beginPath();fx.arc(cx+Math.cos(a)*210,cy+Math.sin(a)*70,3.5,0,7);fx.fillStyle='rgba(255,184,77,.65)';fx.fill();
  }else if(FX.scene==='exponential'){
    for(let k=0;k<5;k++){fx.beginPath();for(let x=0;x<=w;x+=18){const q=x/w,y=h*(.83-Math.pow(q,3.6)*(.55+k*.035));x?fx.lineTo(x,y):fx.moveTo(x,y)}fx.strokeStyle=`rgba(${k===0?'255,184,77':'77,232,255'},${.16-k*.022})`;fx.lineWidth=k===0?1.6:1;fx.stroke()}
    const q=(t*.045+FX.seed)%1,x=q*w,y=h*(.83-Math.pow(q,3.6)*.55);fx.beginPath();fx.arc(x,y,4,0,7);fx.fillStyle='rgba(255,255,255,.7)';fx.fill();
  }else if(FX.scene==='signals'){
    const lanes=[.2,.34,.72,.84];lanes.forEach((y,i)=>{const q=(t*(.035+i*.009)+FX.seed*.01+i*.23)%1;line(0,y*h,w,y*h,'rgba(77,232,255,.045)');const g=fx.createLinearGradient((q-.12)*w,0,q*w,0);g.addColorStop(0,'transparent');g.addColorStop(1,i%2?'rgba(255,184,77,.45)':'rgba(77,232,255,.45)');fx.fillStyle=g;fx.fillRect((q-.12)*w,y*h-1,w*.12,2)});
  }else if(FX.scene==='utopia'){
    /* o mundo incrível: cidade do futuro no horizonte, drones e pássaros no céu, luz subindo */
    fx.globalCompositeOperation='source-over';
    const base=h*.92;
    FX.nodes.forEach((n,i)=>{
      const bw=24+((i*37)%44),bh=44+((i*53)%160)+Math.sin(t*.55+n.p)*5,x=n.x*w;
      fx.fillStyle=`rgba(96,146,186,${.11+.05*Math.sin(t*.4+i)})`;
      fx.fillRect(x-bw/2,base-bh,bw,bh);
      if(Math.sin(t*1.3+i*2.7)>.5){fx.fillStyle='rgba(255,190,90,.55)';fx.fillRect(x-2,base-bh+10+(i%5)*16,4,4)}
      if(i%4===0){fx.strokeStyle='rgba(10,126,164,.25)';fx.lineWidth=1;
        fx.beginPath();fx.arc(x,base-bh-8,4,0,7);fx.stroke()}
    });
    FX.particles.slice(0,14).forEach((p,i)=>{
      p.x+=p.v*.0004;if(p.x>1.05){p.x=-.05;p.y=.08+Math.random()*.4}
      const x=p.x*w,y=p.y*h*.5+Math.sin(t*1.2+p.a)*10,s=3+p.z*4,f=Math.sin(t*6+p.a)*s*.5;
      fx.strokeStyle=`rgba(40,90,130,${.22+.2*p.z})`;fx.lineWidth=1.4;
      fx.beginPath();fx.moveTo(x-s,y-f);fx.lineTo(x,y);fx.lineTo(x+s,y-f);fx.stroke();
    });
    FX.particles.slice(14,48).forEach(p=>{
      p.y-=p.v*.0009;if(p.y<-.05){p.y=1.05;p.x=Math.random()}
      fx.beginPath();fx.arc(p.x*w,p.y*h,1+p.z*1.6,0,7);
      fx.fillStyle=`rgba(235,160,50,${.1+.22*p.z*Math.abs(Math.sin(t*p.v*2+p.a))})`;fx.fill();
    });
  }
}

function txStormFrame(sctx,w,h,STORM,drops,newDrop,GLYPHS,now){
  if(STORM.mode==='clear'){
    /* vagalumes dourados subindo — o céu depois da tempestade */
    for(const d of drops){
      d.y-=d.v*.0016; if(d.y<-.05){Object.assign(d,newDrop(false));d.y=1.05}
      const x=(d.x+Math.sin(now*d.v*2+d.len*90)*.012)*w, y=d.y*h;
      const tw=.4+.6*Math.abs(Math.sin(now*d.v*3+d.len*50)); // cintilar
      sctx.beginPath();sctx.arc(x,y,1+tw*1.6,0,7);
      sctx.fillStyle=`rgba(255,214,130,${d.o*tw})`;
      sctx.shadowColor='rgba(255,200,110,.9)';sctx.shadowBlur=8;sctx.fill();
    }
    sctx.shadowBlur=0;
    return;
  }
  if(STORM.mode==='hail'){
    /* granizo digital: pedras rápidas e brilhantes com rastro curto */
    for(const d of drops){
      d.y+=d.v*.011; d.x+=.0011*Math.sin(now*2+d.len*80);
      if(d.y>1.05)Object.assign(d,newDrop(false));
      const x=d.x*w,y=d.y*h;
      sctx.strokeStyle=`rgba(160,220,255,${d.o*.5})`;sctx.lineWidth=1;
      sctx.beginPath();sctx.moveTo(x,y-9*d.z);sctx.lineTo(x,y);sctx.stroke();
      sctx.beginPath();sctx.arc(x,y,.8+d.z*1.8,0,7);
      sctx.fillStyle=`rgba(205,238,255,${Math.min(1,d.o*1.2)})`;sctx.fill();
    }
    return;
  }
  if(STORM.mode==='electric'){
    /* tempestade elétrica: chuva fina + micro-arcos crepitando no topo */
    for(const d of drops){
      d.y+=d.v*.008;if(d.y>1.05)Object.assign(d,newDrop(false));
      const x=d.x*w,y=d.y*h,l=d.len*h*.6;
      sctx.strokeStyle=`rgba(150,225,255,${d.o*.7})`;sctx.lineWidth=.6+d.z*.7;
      sctx.beginPath();sctx.moveTo(x,y-l);sctx.lineTo(x,y);sctx.stroke();
    }
    if(Math.random()<.12){
      let x=Math.random()*w,y=Math.random()*h*.4;
      sctx.strokeStyle='rgba(190,240,255,.75)';sctx.shadowColor='rgba(120,210,255,1)';
      sctx.shadowBlur=14;sctx.lineWidth=1.3;
      sctx.beginPath();sctx.moveTo(x,y);
      for(let i=0;i<6;i++){x+=(Math.random()-.5)*46;y+=Math.random()*26;sctx.lineTo(x,y)}
      sctx.stroke();sctx.shadowBlur=0;
    }
    return;
  }
  if(STORM.mode==='tornado'){
    /* vórtice de dados: funil girando à direita do palco */
    const fx=w*.68;
    for(const d of drops){
      d.y+=d.v*.005; if(d.y>1.05){Object.assign(d,newDrop(false))}
      const ang=now*(2.2+d.v*2.5)+d.x*40;
      const rad=(.04+.24*(1-d.y))*w*.5;       // largo em cima, estreito embaixo
      const x=fx+Math.sin(ang)*rad, y=d.y*h;
      const depth=(Math.cos(ang)+1)/2;         // frente/trás do funil
      if(d.g){
        sctx.font='12px monospace';
        sctx.fillStyle=`rgba(77,232,255,${d.o*(.25+.75*depth)})`;
        sctx.fillText(d.g,x,y);
      }else{
        sctx.strokeStyle=`rgba(130,215,255,${d.o*(.2+.7*depth)})`;sctx.lineWidth=1.1;
        sctx.beginPath();sctx.moveTo(x,y);
        sctx.lineTo(x+Math.cos(ang)*10,y+4);sctx.stroke();
      }
    }
    return;
  }
  /* chuva (rain) e rajada lateral (wind) */
  if(now>STORM.nextGust){STORM.gustTarget=.25+Math.random()*1.5;STORM.nextGust=now+1.8+Math.random()*5.5}
  STORM.gust+=(STORM.gustTarget-STORM.gust)*.008;
  const windo=STORM.mode==='wind' ? .24+.12*STORM.intensity : .07*STORM.intensity;
  const gust=STORM.mode==='wind'?STORM.gust:.65+STORM.gust*.22;
  for(const d of drops){
    d.y+=d.v*(.006+.004*STORM.intensity); d.x+=d.v*windo*gust*.006;
    if(d.y>1.05||d.x>1.1){Object.assign(d,newDrop(false));d.x=Math.random()*1.1-.1}
    const x=d.x*w,y=d.y*h;
    if(d.g){
      sctx.font='13px monospace';
      sctx.fillStyle=`rgba(77,232,255,${d.o*.8})`;
      sctx.fillText(d.g,x,y);
      if(Math.random()<.02)d.g=GLYPHS[Math.floor(Math.random()*GLYPHS.length)];
    }else{
      const l=d.len*h;
      const grad=sctx.createLinearGradient(x,y-l,x-windo*gust*l,y);
      grad.addColorStop(0,'transparent');
      grad.addColorStop(1,`rgba(130,215,255,${d.o})`);
      sctx.strokeStyle=grad;sctx.lineWidth=.45+d.z*1.05;
      sctx.beginPath();sctx.moveTo(x,y-l);sctx.lineTo(x-windo*gust*l*.6,y);sctx.stroke();
    }
  }
}

  /* 19. Button */
  function Button(p) {
    var variant = p.variant || 'ghost';
    var rest = Object.assign({}, p);
    delete rest.variant; delete rest.children; delete rest.className;
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('tx-btn', 'tx-btn-' + variant, p.className) }), p.children);
  }

  /* 20. Input */
  var inputSeq = 0;
  function Input(p) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = p.id || ('tx-input-' + (++inputSeq));
    var rest = Object.assign({}, p);
    delete rest.label; delete rest.hint; delete rest.className; delete rest.style;
    rest.id = idRef.current;
    if (p.hint) rest['aria-describedby'] = idRef.current + '-hint';
    return h('div', { className: cx('tx-field', p.className), style: p.style },
      p.label ? h('label', { className: 'tx-field-label label-hud', htmlFor: idRef.current }, p.label) : null,
      h('input', Object.assign({}, rest, { className: 'tx-input' })),
      p.hint ? h('span', { className: 'tx-field-hint', id: idRef.current + '-hint' }, p.hint) : null);
  }

  window.TenX = {
    Kicker: Kicker, Headline: Headline, Quote: Quote, StatCard: StatCard, StatGrid: StatGrid, BarChart: BarChart,
    PriceCard: PriceCard, Timeline: Timeline, ImpactChain: ImpactChain, Horizon: Horizon, OrderedActions: OrderedActions,
    PointList: PointList, Reflection: Reflection, LetterTiles: LetterTiles, Box: Box, HudShell: HudShell,
    NewsCard: NewsCard, LiveBadge: LiveBadge, JarvisOrb: JarvisOrb, Stage: Stage, Button: Button, Input: Input,
    BootScreen: BootScreen, DigitalStorm: DigitalStorm, ContextScene: ContextScene, Clouds: Clouds, GlitchText: GlitchText,
    TypeWriter: TypeWriter, CountUp: CountUp, Reveal: Reveal, HudReticle: HudReticle, Wordmark: Wordmark
  };
})();
