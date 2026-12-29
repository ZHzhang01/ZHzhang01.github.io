/* Three-axis comparison for the research roadmap. No chart library required. */
(() => {
  'use strict';

  const images = document.querySelectorAll('img[src$="/Statistical_Foundation_Model_Radar.png"]');
  if (!images.length) return;

  // Relative distances digitized from the illustration, not benchmark scores.
  // Axes, in order: efficiency, statistical task coverage, performance.
  const models = [
    { name: 'Statistical Foundation Model (Ours)', color: '#0066a4',
      radii: [1, 1, 1], dash: '', mark: 'M-5.3 0a5.3 5.3 0 1 0 10.6 0a5.3 5.3 0 1 0-10.6 0' },
    { name: 'Classical Mathematical Statistics', color: '#c45200',
      radii: [.84, .73, .30], dash: '10 4', mark: 'M-4.8-4.8h9.6v9.6h-9.6Z' },
    { name: 'Predictive Model', color: '#007d68',
      radii: [.73, .30, .84], dash: '4 3.5', mark: 'M0-6.5L6 4.7H-6Z' },
    { name: 'General-Purpose Model (e.g., GPT)', color: '#934288',
      radii: [.30, .84, .73], dash: '10 3 2 3', mark: 'M0-6.3L6.3 0L0 6.3L-6.3 0Z' }
  ];
  const axes = [[0, -1], [-Math.sqrt(3) / 2, .5], [Math.sqrt(3) / 2, .5]];
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // Illustrative task variation only. Neither distance nor duration denotes
  // a measured effect size or win rate. Keep the other eleven radii fixed.
  const general = 3, performance = 2;
  const peakRadius = 1.16;
  function scenario(phase) {
    const seconds = (phase % (2 * Math.PI)) * 9 / Math.PI;
    const t = clamp(Math.min(seconds - 1.8, 6.4 - seconds) / 1.15, 0, 1);
    return t * t * (3 - 2 * t);
  }

  // The three endpoints have z = 1/sqrt(2), making the three axes
  // mutually perpendicular. Their head-on projection matches the PNG.
  function project(yaw, pitch, radius, width, height) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const z = Math.SQRT1_2;
    const camera = (x, y, depth) => {
      const d = depth * cy - x * sy;
      return [x * cy + depth * sy, y * cp - d * sp, d * cp + y * sp];
    };
    // Use orthographic projection to preserve fractions along every axis.
    // A slight camera roll helps convey depth at small viewing angles.
    const roll = .24 * yaw;
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const pts = axes.map(([x, y]) => {
      const [u, v, d] = camera(x, y, z);
      return [u * cr - v * sr, u * sr + v * cr, d];
    });
    const ys = pts.map(p => p[1]);
    const origin = [width / 2 - radius * pts.reduce((s, p) => s + p[0], 0) / 4,
      height / 2 - radius * (Math.min(...ys) + Math.max(...ys)) / 2, 0];
    const at = (i, r) => [origin[0] + radius * pts[i][0] * r,
      origin[1] + radius * pts[i][1] * r, pts[i][2] * r];
    return { origin, tips: axes.map((_, i) => at(i, 1)), at };
  }

  function svg(parent, tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.appendChild(el);
    return el;
  }

  function html(parent, tag, cls, label) {
    const el = document.createElement(tag);
    el.className = cls;
    if (label) el.textContent = label;
    parent.appendChild(el);
    return el;
  }

  const xy = p => p[0].toFixed(2) + ',' + p[1].toFixed(2);
  const polygon = (el, points) => el.setAttribute('points', points.map(xy).join(' '));
  const position = (el, p, scale = 1) => el.setAttribute('transform',
    'translate(' + xy(p) + ') scale(' + scale.toFixed(3) + ')');

  function plot(root) {
    const faces = axes.map(() => svg(root, 'polygon', { fill: '#4385b4' }));
    const grid = [1, 2, 3, 4].map(() => svg(root, 'polygon',
      { fill: 'none', stroke: '#bfced9', 'stroke-width': 1 }));
    const spokes = axes.map(() => svg(root, 'path',
      { fill: 'none', stroke: '#93a8b8', 'stroke-width': 1.15 }));
    const hub = svg(root, 'circle', { r: 2.5, fill: '#8097a9' });
    const series = models.map((m, i) => {
      const group = svg(root, 'g');
      const halo = i === general && svg(group, 'circle', {
        r: 11, fill: m.color, 'fill-opacity': .13, stroke: m.color, 'stroke-opacity': .55
      });
      const edge = svg(group, 'polygon', { fill: 'none', stroke: m.color,
        'stroke-linejoin': 'round', 'stroke-dasharray': m.dash || 'none' });
      const marks = axes.map(() => svg(group, 'path',
        { d: m.mark, fill: m.color, stroke: 'white', 'stroke-width': 1.25 }));
      return { group, edge, marks, halo };
    });
    const labels = ['Time efficiency / Token efficiency', 'Statistical task coverage', 'Performance']
      .map(name => {
        const label = svg(root, 'text', { fill: '#192733', 'text-anchor': 'middle',
          'font-family': 'Helvetica Neue, Helvetica, Arial, sans-serif', 'font-weight': 600 });
        label.textContent = name;
        return label;
      });

    function draw(w, h, radius, yaw, pitch, variation = 0) {
      const { origin, tips, at } = project(yaw, pitch, radius, w, h);
      const base = models[general].radii[performance];
      const value = base + (peakRadius - base) * variation;
      const leading = clamp((value - 1) / (peakRadius - 1), 0, 1);
      const scale = clamp(w / 730, .76, 1.13);
      const font = clamp(w / 39, w < 310 ? 12 : 13, 21);
      grid.forEach((el, k) => polygon(el, axes.map((_, i) => at(i, .2 * (k + 1)))));
      position(hub, origin, scale);
      tips.forEach((tip, i) => {
        const next = tips[(i + 1) % 3];
        polygon(faces[i], [origin, tip, next]);
        faces[i].setAttribute('fill-opacity', (.024 + .046 * (1 + tip[2] - next[2])).toFixed(3));
        const end = i === performance && value > 1 ? at(i, value) : tip;
        spokes[i].setAttribute('d', 'M' + xy(origin) + 'L' + xy(end));
        const pad = [8.35, 6.1, 3.3][i] * font + 2;
        const x = clamp(end[0], pad, w - pad);
        let y = Math.max(end[1], tip[1]) + (i === 0 ? -font * .97 : font * 1.76);
        if (i === performance) y += 3 * scale * leading;
        if (i) {
          const other = tips[3 - i];
          const slope = Math.max(0, other[1] - tip[1]) / Math.abs(other[0] - tip[0]);
          y += Math.max(0, slope * (pad + Math.abs(x - tip[0])) - font * .39);
        }
        labels[i].setAttribute('x', x.toFixed(2));
        labels[i].setAttribute('y', y.toFixed(2));
        labels[i].setAttribute('font-size', font.toFixed(2));
      });
      series.forEach(({ edge, marks, halo }, j) => {
        const pts = models[j].radii.map((v, i) =>
          at(i, j === general && i === performance ? value : v));
        if (halo) {
          position(halo, pts[performance], scale);
          halo.setAttribute('opacity', leading.toFixed(3));
        }
        polygon(edge, pts);
        edge.setAttribute('stroke-width', (scale * (j ? 2.65 : 3.6)).toFixed(2));
        marks.forEach((mark, i) => {
          const emphasis = j === general && i === performance ? .18 * leading : 0;
          position(mark, pts[i], scale * (.94 + pts[i][2] * .105 + emphasis));
        });
      });
    }
    function highlight(index) {
      series.forEach(({ group }, i) => group.setAttribute('opacity',
        index < 0 || index === i ? 1 : i === 0 ? .45 : .14));
    }
    return { draw, highlight };
  }

  const style = document.createElement('style');
  style.textContent = `
    .sfm-radar { display:block; width:100%; max-width:840px; margin:1.6em auto 1.8em;
      font:normal 16px/1.35 "Helvetica Neue",Helvetica,Arial,sans-serif;
      color:#1a2934; background:#fff; container-type:inline-size; scroll-margin-top:4em; }
    .sfm-radar .sfm-plot { display:block; margin:auto; width:100%; cursor:grab;
      touch-action:pan-y pinch-zoom; user-select:none; -webkit-user-select:none; }
    .sfm-radar .sfm-plot:active { cursor:grabbing; }
    .sfm-radar .sfm-legend { display:grid; grid-template-columns:auto auto; justify-content:center;
      gap:3px 4cqw; margin:0 auto; padding:0 6px; }
    .sfm-radar button, .sfm-radar .sfm-original { display:inline-flex; align-items:center;
      gap:7px; padding:4px; margin:0; border:0; border-radius:3px; background:none;
      box-shadow:none; color:inherit; letter-spacing:normal; text-align:left; text-indent:0;
      font:inherit; text-transform:none; text-decoration:none; cursor:pointer; min-height:32px; }
    .sfm-radar .sfm-key { font-size:clamp(13px,2cqw,17px); font-weight:500; }
    .sfm-radar .sfm-key svg { width:2.6em; flex:none; }
    .sfm-radar .sfm-key:first-child { font-weight:600; }
    .sfm-radar button:hover, .sfm-radar button[aria-pressed="true"], .sfm-radar .sfm-original:hover {
      color:#00598e; background:#edf5fa; text-decoration:none; }
    .sfm-radar :focus-visible { outline:2px solid #0066a4; outline-offset:2px; }
    .sfm-radar .sfm-scenario { display:flex; flex-wrap:wrap; justify-content:center;
      align-items:center; gap:0 6px; margin:12px auto 0; padding:0 4px;
      font-size:14px; color:#465b69; text-align:center; text-wrap:balance; }
    .sfm-radar .sfm-scenario button { color:#84397b; font-weight:600;
      text-decoration:underline; text-underline-offset:3px; }
    .sfm-radar .sfm-tools { display:flex; align-items:center; justify-content:center;
      flex-wrap:wrap; gap:0 14px; margin:4px auto 0; color:#516371; font-size:13px; }
    .sfm-radar .sfm-tools svg { width:15px; height:15px; flex:none; }
    .sfm-radar .sfm-hint { border-right:1px solid #ccd6dd; padding-right:18px; }
    @container (max-width:620px) {
      .sfm-radar .sfm-legend { grid-template-columns:auto; gap:0; }
      .sfm-radar .sfm-key { font-size:14px; min-height:34px; }
      .sfm-radar .sfm-tools { margin-top:8px; gap:0 8px; }
      .sfm-radar .sfm-hint { display:none; }
    }
    @media print {
      .sfm-radar { break-inside:avoid; }
      .sfm-radar .sfm-tools, .sfm-radar .sfm-scenario button { display:none; }
      .sfm-radar .sfm-plot g { opacity:1; }
    }`;
  document.head.appendChild(style);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function mount(img) {
    const zh = /[\u4e00-\u9fff]/.test(img.alt);
    const host = img.closest('p') || img.closest('a') || img;
    const figure = document.createElement('div');
    figure.className = 'sfm-radar';
    figure.setAttribute('role', 'group');
    figure.setAttribute('aria-label', img.alt);
    const root = svg(figure, 'svg', { class: 'sfm-plot', role: 'img', tabindex: 0,
      'aria-label': img.alt + (zh ? '。拖动或按方向键旋转，按 Home 键复位。' :
        '. Drag or use arrow keys to rotate. Press Home to reset.') });
    const { draw, highlight } = plot(root);
    const legend = html(figure, 'div', 'sfm-legend');
    const note = html(figure, 'div', 'sfm-scenario');
    html(note, 'span', '', zh ? '通用大模型在部分任务中可取得最佳性能。' :
      'General-purpose models can outperform the others on some tasks.');
    const example = html(note, 'button', '', zh ? '查看示意' : 'View example');
    example.type = 'button';
    example.title = zh ? '暂停并查看领先情景。动画时长不代表实际领先频率。' :
      'Pause at an illustrative example. Animation timing does not represent a win rate.';
    const toolbar = html(figure, 'div', 'sfm-tools');
    html(toolbar, 'span', 'sfm-hint', zh ? '拖动旋转' : 'Drag to rotate');

    function control(tag, path, label) {
      const el = html(toolbar, tag, tag === 'a' ? 'sfm-original' : 'sfm-control');
      if (tag === 'button') el.type = 'button';
      const icon = svg(el, 'svg', { viewBox: '0 0 20 20', 'aria-hidden': true });
      svg(icon, 'path', { d: path, fill: 'none', stroke: 'currentColor',
        'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      html(el, 'span', '', label);
      return el;
    }

    const toggle = control('button', '', '');
    const reset = control('button', 'M3 3v5h5M3 8a7.1 7.1 0 1 1 .7 6', zh ? '复位' : 'Reset');
    const original = control('a', 'M8 4H3v13h13v-5M11 3h6v6M17 3l-8 8', zh ? '原图' : 'Original');
    original.href = img.src;
    original.target = '_blank';
    original.rel = 'noopener';

    let w, h, radius, yaw = 0, pitch = 0;
    let playing = !reduced.matches, visible = false, printing = false;
    let frame = 0, last = 0, phase = 0, drag = null, selected = -1;
    const paint = () => draw(w, h, radius, printing ? 0 : yaw, printing ? 0 : pitch,
      printing ? 0 : scenario(phase));
    function resize() {
      const width = Math.round(figure.getBoundingClientRect().width);
      if (!width) { figure.removeAttribute('id'); return; }
      figure.id = 'sfm-radar';
      if (width === w) return;
      w = width;
      radius = Math.min(w * .36, 244);
      h = Math.ceil(1.71 * radius + clamp(w * .098, 58, 82));
      // Reserve space below Performance without rescaling the reference plot.
      const total = h + Math.ceil(.13 * radius);
      root.setAttribute('viewBox', '0 0 ' + w + ' ' + total);
      root.setAttribute('height', total);
      paint();
    }

    // Stay inside the viewing cone where all three axes remain legible.
    function rotate(x, y) {
      yaw = clamp(x, -.48, .48);
      pitch = clamp(y, -.37 + .64 * Math.abs(yaw), .36);
      paint();
    }

    function tick(time) {
      const dt = last ? Math.min(64, time - last) : 0;
      last = time;
      phase += dt * Math.PI / 9000;
      const ease = 1 - Math.exp(-dt / 240);
      rotate(yaw + (.42 * Math.sin(phase) - yaw) * ease,
        pitch + (.185 * Math.sin(2 * phase) + .065 * (1 - Math.cos(phase)) - pitch) * ease);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      const run = playing && visible && !document.hidden && !printing;
      if (!run && frame) {
        cancelAnimationFrame(frame);
        last = frame = 0;
      } else if (run && !frame) frame = requestAnimationFrame(tick);
      toggle.querySelector('path').setAttribute('d', playing ? 'M7 4v12M13 4v12' : 'M6 3l10 7L6 17Z');
      toggle.lastChild.textContent = playing ? (zh ? '暂停' : 'Pause') : (zh ? '播放' : 'Play');
    }

    const keys = models.map((m, i) => {
      const key = html(legend, 'button', 'sfm-key');
      key.type = 'button';
      key.setAttribute('aria-pressed', 'false');
      key.title = (zh ? '突出显示 ' : 'Highlight ') + m.name;
      const swatch = svg(key, 'svg', { viewBox: '0 0 46 16', 'aria-hidden': true });
      svg(swatch, 'path', { d: 'M1 8H45', stroke: m.color, 'stroke-width': i ? 2.7 : 3.6,
        'stroke-dasharray': m.dash || 'none' });
      svg(swatch, 'path', { d: m.mark, transform: 'translate(23 8)', fill: m.color,
        stroke: 'white', 'stroke-width': 1.15 });
      html(key, 'span', '', m.name);
      key.addEventListener('click', () => select(selected === i ? -1 : i));
      return key;
    });
    function select(index) {
      selected = index;
      keys.forEach((key, i) => key.setAttribute('aria-pressed', String(index === i)));
      highlight(index);
    }
    function front() {
      playing = false;
      phase = 0;
      select(-1);
      rotate(0, 0);
      sync();
    }
    reset.addEventListener('click', front);
    example.addEventListener('click', () => {
      playing = false;
      phase = 4 * Math.PI / 9;
      select(-1);
      rotate(0, 0);
      sync();
    });
    toggle.addEventListener('click', () => { playing = !playing; sync(); });
    root.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, yaw, pitch, id: e.pointerId };
      root.setPointerCapture(e.pointerId);
    });
    root.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) < 3) return;
      if (playing) { playing = false; sync(); }
      rotate(drag.yaw + dx / radius, drag.pitch - dy / radius);
    });
    root.addEventListener('lostpointercapture', () => { drag = null; });
    root.addEventListener('keydown', e => {
      const delta = { ArrowLeft: [-.07, 0], ArrowRight: [.07, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] };
      if (e.key === 'Home') front();
      else if (delta[e.key]) {
        playing = false;
        sync();
        rotate(yaw + delta[e.key][0], pitch + delta[e.key][1]);
      } else return;
      e.preventDefault();
    });

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const sizing = new ResizeObserver(resize);
    reduced.addEventListener('change', () => { if (reduced.matches) front(); });
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('beforeprint', () => { printing = true; sync(); if (w) paint(); });
    window.addEventListener('afterprint', () => { printing = false; sync(); if (w) paint(); });
    host.replaceWith(figure);
    resize();
    sync();
    sizing.observe(figure);
    observer.observe(figure);
  }

  images.forEach(mount);
})();
