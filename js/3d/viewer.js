/* ==========================================================
   3d/viewer.js
   Draws one 3D model (3d/models.js) in the "3D view" window that
   js/model3d.js opens: soft studio light and shadows, turn by
   dragging (or the arrow keys), zoom with the wheel, pinch or + and −.
   - Labels: a name pinned to each labelled part. Clicking one opens
     that part's page. Labels for parts inside show once it is opened.
   - Open it up: the parts move apart (an exploded view) and back.
   - Fans spin, a hard drive's arm swings and a printer's carriage
     moves, unless the visitor prefers reduced motion.
   - A click on a labelled part (on the part itself or its label) is
     reported with o.onLabel(id, label); enter() then flies the camera
     into that part and opens its own model, which arrives as if seen
     from inside; leave() goes back out to a bigger model, arriving
     from the part it came from.
   One WebGL renderer is kept for the page and reused for every model.
   ========================================================== */
import * as T from '../vendor/three.js';
import { OrbitControls, RoomEnvironment } from '../vendor/three.js';
import { build, IDS } from './models.js';

export { IDS };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function createViewer(host, labelsEl, o){
  /* o: {reduce: () => bool, nameOf(id), onLabel(id, label), onAuto(on), onOpen(open)} */
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const canvas = renderer.domElement; canvas.className = 'm3d-canvas';
  host.prepend(canvas);

  const scene = new T.Scene();
  const pmrem = new T.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.environment = envTex; scene.environmentIntensity = .85;
  const camera = new T.PerspectiveCamera(32, 1, .1, 5000);
  const key = new T.DirectionalLight(0xffffff, 1.9);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .03; key.shadow.radius = 4;
  const rim = new T.DirectionalLight(0xbfe9ff, .7);
  scene.add(key, key.target, rim, new T.HemisphereLight(0xffffff, 0x3a4450, .35));
  const ground = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShadowMaterial({ opacity: .2 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.screenSpacePanning = true;
  controls.autoRotateSpeed = 1.1; controls.rotateSpeed = .8; controls.zoomSpeed = .9;
  controls.addEventListener('start', () => { if (controls.autoRotate){ controls.autoRotate = false; o.onAuto(false); } });

  let cur = null;            /* {id, root, labels, ticks, movers, fit0, fit1, hasOpen, byObj} */
  let tween = null;          /* a camera flight: {t, ms, c0, c1, d0, d1, done} */
  let exT = 0, exGoal = 0, running = false, raf = 0, last = 0, frame = 0, showLabels = true, focusId = null;
  const v = new T.Vector3(), ray = new T.Raycaster();

  function dispose(root){
    root.traverse(n => {
      if (n.geometry) n.geometry.dispose();
      const ms = n.material ? [].concat(n.material) : [];
      ms.forEach(m => { ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap'].forEach(k => m[k] && m[k].dispose()); m.dispose(); });
    });
  }
  /* how far the camera must be, looking at the middle of box b from direction dir (default: where it is now),
     for every corner of the box to be in view with a small margin */
  function fitFor(b, dir){
    const c = b.getCenter(new T.Vector3()), r = b.getSize(new T.Vector3()).length() / 2;
    const d = (dir || camera.position.clone().sub(controls.target)).clone().normalize();
    const right = new T.Vector3().crossVectors(d, new T.Vector3(0, 1, 0)).normalize(), up = new T.Vector3().crossVectors(right, d);
    const tv = Math.tan(camera.fov * Math.PI / 360) * .88, th = tv * camera.aspect;
    let D = 0;
    for (let i = 0; i < 8; i++){
      const p = new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c);
      const a = p.dot(d);
      D = Math.max(D, a + Math.abs(p.dot(right)) / th, a + Math.abs(p.dot(up)) / tv);
    }
    return { c, d: Math.max(D, r * 1.2), r };
  }
  function applyEx(t){
    const e = ease(t);
    cur.movers.forEach(m => m.obj.position.copy(m.base).addScaledVector(m.obj.userData.ex, e));
  }
  function boxAt(t){ applyEx(t); cur.root.updateMatrixWorld(true); return new T.Box3().setFromObject(cur.root); }

  function show(id, focus, arrive){
    if (hot){ hot = null; canvas.style.cursor = ''; }
    if (cur){ scene.remove(cur.root); dispose(cur.root); }
    const b = build(id);
    const movers = [];
    b.root.traverse(n => { if (n.userData.ex) movers.push({ obj: n, base: n.position.clone() }); });
    cur = { id, root: b.root, labels: b.labels, ticks: b.ticks, movers, hasOpen: movers.length > 0, byObj: new Map() };
    /* the labels of each labelled object, so a click on a part finds its label */
    cur.labels.forEach(l => { const k = l.anchor.parent; if (!cur.byObj.has(k)) cur.byObj.set(k, []); cur.byObj.get(k).push(l); });
    scene.add(b.root);
    exT = exGoal = 0;
    const b0 = boxAt(0), b1 = cur.hasOpen ? boxAt(1) : b0.clone(); applyEx(0);
    cur.box0 = b0; cur.box1 = b1;
    const all = b0.clone().union(b1), size = all.getSize(new T.Vector3()), R = size.length() / 2;
    ground.position.set(all.getCenter(v).x, all.min.y - .02, all.getCenter(v).z); ground.scale.setScalar(R * 12);
    /* the key light from the upper front left, its shadow box sized to the model */
    const c = all.getCenter(new T.Vector3());
    key.position.copy(c).add(new T.Vector3(-.55, 1.15, .7).normalize().multiplyScalar(R * 3));
    key.target.position.copy(c);
    rim.position.copy(c).add(new T.Vector3(.8, .5, -1).normalize().multiplyScalar(R * 3));
    const sc = key.shadow.camera; sc.left = sc.bottom = -R * 1.15; sc.right = sc.top = R * 1.15; sc.near = R * .5; sc.far = R * 6; sc.updateProjectionMatrix();
    cur.dir = new T.Vector3(...b.view).normalize();
    cur.R = R;
    /* labels */
    labelsEl.textContent = '';
    focusId = focus && cur.labels.some(l => l.id === focus) ? focus : null;
    cur.labels.forEach(l => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'm3d-lab' + (l.id === focusId ? ' cur' : '') + (l.inside ? ' in' : '');
      el.innerHTML = '<i></i><span></span>'; el.lastChild.textContent = l.text || o.nameOf(l.id);
      el.title = 'Open the ' + o.nameOf(l.id) + ' page';
      el.addEventListener('click', () => { if (!leaving()) o.onLabel(l.id, l); });
      labelsEl.appendChild(el); l.el = el; l.hidden = false; l.behind = false;
    });
    resize(); reset();
    const fl = focusId && cur.labels.find(l => l.id === focusId);
    if (fl && fl.inside) setOpen(true);
    if (arrive) arriving(arrive.dir, arrive.from);
    return { hasOpen: cur.hasOpen, labels: cur.labels.length, insideOnly: cur.labels.length > 0 && cur.labels.every(l => l.inside) };
  }
  function reset(){
    if (!cur) return;
    if (tween && !tween.done){ tween = null; controls.enabled = true; host.classList.remove('m3d-fade'); }   /* an arrival is cut short */
    const f = fitFor(exGoal ? cur.box1 : cur.box0, cur.dir);
    controls.target.copy(f.c);
    camera.position.copy(f.c).addScaledVector(cur.dir, f.d);
    camera.near = f.r / 50; camera.far = f.r * 60; camera.updateProjectionMatrix();
    controls.minDistance = f.d * .25; controls.maxDistance = f.d * 3.5;
    controls.update();
  }
  function setOpen(on){
    if (!cur || !cur.hasOpen) return;
    exGoal = on ? 1 : 0;
    if (o.reduce()){ exT = exGoal; applyEx(exT); reframe(on ? 0 : 1, exT); }
    o.onOpen(on);
  }
  /* keep the model in view while it opens: move the camera with the change in its size */
  function reframe(from, to){
    const a = fitFor(cur.box0), b = fitFor(cur.box1);
    const lerp = (t) => ({ c: a.c.clone().lerp(b.c, t), d: a.d + (b.d - a.d) * t });
    const p = lerp(ease(from)), q = lerp(ease(to));
    const off = camera.position.clone().sub(controls.target);
    const k = q.d / p.d;
    controls.target.add(q.c.clone().sub(p.c));
    camera.position.copy(controls.target).addScaledVector(off, k);
    controls.minDistance = Math.min(a.d, b.d) * .25; controls.maxDistance = Math.max(a.d, b.d) * 3.5;
  }
  /* ---- going into a part, and back out ----
     flyTo moves the camera's target to c and its distance to d, keeping the direction it looks from; the
     orbit limits are lifted during the flight (it passes closer than they allow) and set after it */
  function flyTo(c, d, ms, done, fadeAt, min, max){
    tween = { t: 0, ms, c0: controls.target.clone(), c1: c.clone(), d0: camera.position.distanceTo(controls.target), d1: d, done, fadeAt,
      min: min != null ? min : controls.minDistance, max: max != null ? max : controls.maxDistance };
    controls.enabled = false; controls.minDistance = 0; controls.maxDistance = Infinity;
  }
  const centreOf = obj => { const b = new T.Box3().setFromObject(obj); return { c: b.getCenter(new T.Vector3()), r: Math.max(b.getSize(new T.Vector3()).length() / 2, 1e-3) }; };
  /* the new model, just shown: inside a part (dir 'in') it starts close up and pulls back to its usual view;
     coming back out (dir 'out') it starts on the part it came from and pulls back to show the whole model */
  function arriving(dir, fromId){
    host.classList.remove('m3d-fade');
    if (o.reduce()) return;
    const f = fitFor(exGoal ? cur.box1 : cur.box0, cur.dir), back = cur.labels.find(l => l.id === fromId);
    const D = camera.position.clone().sub(controls.target).normalize();
    if (dir === 'out' && back){
      const p = centreOf(back.anchor.parent);
      controls.target.copy(p.c); camera.position.copy(p.c).addScaledVector(D, Math.max(p.r * 2.2, f.d * .12));
    } else camera.position.copy(controls.target).addScaledVector(D, f.d * (dir === 'out' ? 1.9 : .24));
    flyTo(f.c, f.d, dir === 'out' ? 900 : 800, null, 0, f.d * .25, f.d * 3.5);
  }
  /* an arrival still flying is cut short by a new click (a departure is not: it ends in the next model) */
  const leaving = () => !!(tween && tween.done);
  function settleArrival(){ if (tween && !tween.done){ controls.minDistance = tween.min; controls.maxDistance = tween.max; tween = null; controls.enabled = true; } }
  /* into label l's part, then show model id */
  function enter(id, l, focus){
    if (!cur || leaving()) return null;
    settleArrival();
    if (o.reduce() || !l){ return show(id, focus, { dir: 'in' }); }
    const p = centreOf(l.anchor.parent);
    return new Promise(res => flyTo(p.c, Math.max(p.r * .9, cur.R * .02), 700, () => res(show(id, focus, { dir: 'in' })), .45));
  }
  /* out of this model, then show the bigger model id, arriving from part fromId */
  function leave(id, fromId){
    if (!cur || leaving()) return null;
    settleArrival();
    if (o.reduce()) return show(id, null, { dir: 'out', from: fromId });
    const d = camera.position.distanceTo(controls.target);
    return new Promise(res => flyTo(controls.target, d * 2.6, 550, () => res(show(id, null, { dir: 'out', from: fromId })), .35));
  }
  /* the labelled part under a point of the canvas: the first surface hit, then up through the objects it
     belongs to until one carries a label; of several labels there, the one pinned nearest the point */
  const ndc = new T.Vector2();
  function partAt(cx, cy){
    if (!cur) return null;
    const r = canvas.getBoundingClientRect();
    ndc.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); ray.far = Infinity;
    const hit = ray.intersectObject(cur.root, true).find(i => i.object.visible && !i.object.userData.see);
    if (!hit) return null;
    for (let n = hit.object; n; n = n.parent){
      const ls = cur.byObj.get(n);
      if (!ls) continue;
      const open = exT > .6, ok = ls.filter(l => open || !l.inside);
      if (!ok.length) continue;
      return ok.reduce((a, b) => a.anchor.getWorldPosition(v).distanceTo(hit.point) <= b.anchor.getWorldPosition(new T.Vector3()).distanceTo(hit.point) ? a : b);
    }
    return null;
  }
  /* a click (not a drag) on a part goes to it; hovering one lights its label and shows a pointing hand */
  let down = null, hot = null, hoverRaf = 0;
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener('pointerup', e => {
    if (!down || e.button !== 0 || leaving()) { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), long = performance.now() - down.t;
    down = null;
    if (moved > 6 || long > 600) return;
    const l = partAt(e.clientX, e.clientY);
    if (l) o.onLabel(l.id, l);
  });
  function setHot(l){
    if (hot === l) return;
    if (hot && hot.el) hot.el.classList.remove('hot');
    hot = l; if (hot && hot.el) hot.el.classList.add('hot');
    canvas.style.cursor = l ? 'pointer' : '';
  }
  canvas.addEventListener('pointermove', e => {
    if (e.buttons || e.pointerType !== 'mouse' || hoverRaf) return;
    const x = e.clientX, y = e.clientY;
    hoverRaf = requestAnimationFrame(() => { hoverRaf = 0; setHot(leaving() ? null : partAt(x, y)); });
  });
  canvas.addEventListener('pointerleave', () => setHot(null));

  function resize(){
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(host);

  function placeLabels(){
    if (!cur) return;
    const w = host.clientWidth, h = host.clientHeight, open = exT > .6, check = frame % 8 === 0;
    let shown = 0;
    cur.labels.forEach(l => {
      const hide = !showLabels || (l.inside && !open);
      if (hide !== l.hidden){ l.el.classList.toggle('off', hide); l.hidden = hide; }
      if (hide) return;
      shown++;
      v.setFromMatrixPosition(l.anchor.matrixWorld);
      if (check){
        /* dim a label whose part is hidden behind the model from this side */
        const d = camera.position.distanceTo(v);
        ray.set(camera.position, v.clone().sub(camera.position).normalize()); ray.far = d;
        const hit = ray.intersectObject(cur.root, true).find(i => !i.object.userData.see && !(i.object.material && (i.object.material.transparent || i.object.material.alphaTest)));
        const behind = !!hit && hit.distance < d - cur.R * .03;
        if (behind !== l.behind){ l.el.classList.toggle('behind', behind); l.behind = behind; }
      }
      v.project(camera);
      const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      l.el.style.zIndex = String(1000 - Math.round(v.z * 900));
    });
    o.onShown && o.onShown(shown);
  }

  function loop(now){
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; frame++;
    if (tween){
      const T0 = tween, from = T0.t;
      T0.t = Math.min(1, T0.t + dt * 1000 / T0.ms);
      const e = ease(T0.t), dir = camera.position.clone().sub(controls.target).normalize();
      controls.target.lerpVectors(T0.c0, T0.c1, e);
      camera.position.copy(controls.target).addScaledVector(dir, T0.d0 + (T0.d1 - T0.d0) * e);
      if (T0.fadeAt && from < T0.fadeAt && T0.t >= T0.fadeAt) host.classList.add('m3d-fade');
      if (T0.t >= 1){ tween = null; controls.enabled = true; controls.minDistance = T0.min; controls.maxDistance = T0.max; T0.done && T0.done(); }
    }
    if (cur && exT !== exGoal){
      const from = exT;
      exT = exGoal > exT ? Math.min(exGoal, exT + dt / .9) : Math.max(exGoal, exT - dt / .9);
      applyEx(exT); reframe(from, exT);
    }
    if (cur && !o.reduce()) cur.ticks.forEach(f => f(dt, now / 1000));
    controls.update();
    renderer.render(scene, camera);
    placeLabels();
  }
  function start(){ if (running) return; running = true; last = 0; raf = requestAnimationFrame(loop); }
  function stop(){ running = false; cancelAnimationFrame(raf); }

  /* the keyboard: arrows turn, + and − zoom, 0 resets */
  function orbit(dAz, dPol){
    const off = camera.position.clone().sub(controls.target), s = new T.Spherical().setFromVector3(off);
    s.theta += dAz; s.phi = Math.min(Math.PI - .05, Math.max(.05, s.phi + dPol));
    off.setFromSpherical(s); camera.position.copy(controls.target).add(off);
  }
  function zoom(f){
    const off = camera.position.clone().sub(controls.target), d = off.length() * f;
    off.setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, d))); camera.position.copy(controls.target).add(off);
  }
  host.addEventListener('keydown', e => {
    if (e.target !== host) return;
    const k = e.key, step = Math.PI / 18;
    if (k === 'ArrowLeft') orbit(-step, 0); else if (k === 'ArrowRight') orbit(step, 0);
    else if (k === 'ArrowUp') orbit(0, -step); else if (k === 'ArrowDown') orbit(0, step);
    else if (k === '+' || k === '=') zoom(.85); else if (k === '-' || k === '_') zoom(1 / .85);
    else if (k === '0') reset();
    else return;
    e.preventDefault();
    if (controls.autoRotate){ controls.autoRotate = false; o.onAuto(false); }
  });

  return {
    show, enter, leave, reset, setOpen, start, stop, zoom, busy: () => leaving(),
    setAuto(on){ controls.autoRotate = on; },
    setLabels(on){ showLabels = on; },
    /* a still picture of the model as it is now, w × h pixels with a transparent background
       (build/render-3d-thumbs.mjs makes the small previews on the parts' pictures with it) */
    snapshot(w, h, type = 'image/webp', q = .9){
      const pr = renderer.getPixelRatio();
      renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      reset(); renderer.render(scene, camera);
      const url = canvas.toDataURL(type, q);
      renderer.setPixelRatio(pr); resize(); reset();
      return url;
    },
    destroy(){ stop(); ro.disconnect(); if (cur) dispose(cur.root); envTex.dispose(); pmrem.dispose(); renderer.dispose(); },
  };
}
