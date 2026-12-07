/* ==========================================================
   3d/models-cpu.js
   3D models of the parts inside the chips, reached by going into the CPU
   (and the RAM) in the 3D view: the ALU, its logic unit, the registers,
   the cache, the control unit, and a DRAM chip. They are drawn as the
   silicon looks from above, much enlarged: each block of circuits a raised
   tile in its own colour (the colours of the CPU die's floor plan), joined
   by buses, under a layer of copper wiring that lifts off when the model is
   opened up. Glowing dots show data moving; bits that are 1 light up.
   Same conventions as the other model files; sizes are not to scale.
   ========================================================== */
import { rng } from './kit.js';
const PI = Math.PI;
const Y0 = .6;                                  /* the top of the silicon floor */

/* the silicon floor: dark, with a faint grid of standard cells */
function floor(K, w, d){
  const T = K.T, ch = Math.max(64, Math.round(1024 * d / w));
  const tex = K.canvas(1024, ch, (x, W, H) => {
    x.fillStyle = '#1b2130'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(130,160,210,.08)'; x.lineWidth = 1;
    for (let i = 0; i < W; i += 8){ x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
    for (let j = 0; j < H; j += 8){ x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  });
  const top = K.tmat(tex, { roughness: .25, metalness: .4 }), side = K.plastic(0x2a2f3a, .3);
  return K.at(K.mesh(new T.BoxGeometry(w, Y0, d), [side, side, top, side, side, side]), 0, Y0 / 2, 0);
}
/* a block of circuits: a raised tile, its top patterned (cells, lines or a crossbar) with its name etched on it */
function block(K, w, d, h, color, text, pattern = 'cells'){
  const T = K.T, long = 512, cw = w >= d ? long : Math.max(32, Math.round(long * w / d)), chh = w >= d ? Math.max(32, Math.round(long * d / w)) : long;
  const tex = K.canvas(cw, chh, (x, W, H) => {
    x.fillStyle = color; x.fillRect(0, 0, W, H);
    const s = Math.max(5, Math.round(W / (w * 5)));
    x.fillStyle = 'rgba(255,255,255,.1)'; x.strokeStyle = 'rgba(255,255,255,.17)'; x.lineWidth = 1.5;
    if (pattern === 'cells') for (let i = 2; i < W - 2; i += s) for (let j = 2; j < H - 2; j += s) x.fillRect(i, j, s - 2, s - 2);
    else if (pattern === 'lines') for (let i = 3; i < W; i += s) x.fillRect(i, 0, 1.5, H);
    else if (pattern === 'rows') for (let j = 3; j < H; j += s) x.fillRect(0, j, W, 1.5);
    else if (pattern === 'cross'){ for (let i = -H; i < W; i += s * 2){ x.beginPath(); x.moveTo(i, 0); x.lineTo(i + H, H); x.moveTo(i + H, 0); x.lineTo(i, H); x.stroke(); } }
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, W - 3, H - 3);
    if (text){
      const fs = Math.min(H * .34, W / Math.max(4, text.length) * 1.45);
      x.font = K.font(fs, 800); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = 'rgba(0,0,0,.35)'; x.fillText(text, W / 2 + 1.5, H / 2 + 2);
      x.fillStyle = 'rgba(255,255,255,.92)'; x.fillText(text, W / 2, H / 2);
    }
  });
  const top = K.tmat(tex, { roughness: .35, metalness: .25 }), side = K.plastic(parseInt(color.slice(1), 16), .4);
  const m = K.mesh(new T.BoxGeometry(w, h, d), [side, side, top, side, side, side]);
  m.position.y = Y0 + h / 2;
  return m;
}
const place = (o, x, z, y) => { o.position.x = x; o.position.z = z; if (y != null) o.position.y = y; return o; };
/* a flat bus (copper strip) on the floor from (x0, z0) to (x1, z1), straight along x or z */
function strip(K, x0, z0, x1, z1, wd, mat){
  const w = Math.abs(x1 - x0) || wd, d = Math.abs(z1 - z0) || wd;
  return K.at(K.box(w, .06, d, mat), (x0 + x1) / 2, Y0 + .03, (z0 + z1) / 2);
}
/* text printed on the floor, flat, reading from the front */
function caption(K, text, x, z, w = 4, size = .5, color = '#c9d4e3'){
  const h = size * 1.6, T = K.T;
  const mat = new T.MeshStandardMaterial({ map: K.canvas(Math.round(256 * w / h), 256, (c, W, H) => {
    c.font = K.font(H * .58, 800); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2); }),
    transparent: true, roughness: .6, depthWrite: false });
  const p = K.at(K.plane(w, h, mat), x, Y0 + .02, z, -PI / 2, 0, 0); p.userData.see = true;
  return p;
}
/* glowing dots running along a path on the floor: data moving (they rest where they are if motion is reduced) */
function flow(K, pts, color, n, speed, y = Y0 + .22){
  const segs = []; let L = 0;
  for (let i = 1; i < pts.length; i++){ const a = pts[i - 1], b = pts[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, L, len]); L += len; }
  const mat = K.glow(parseInt(color.slice(1), 16), 2.8);
  const dots = Array.from({ length: n }, () => K.sph(.16, mat, 12, 8));
  dots.forEach(d => { d.castShadow = false; d.userData.see = true; });
  const put = t => dots.forEach((d, i) => {
    const s = ((t * speed + i * L / n) % L + L) % L, g = segs.find(q => s >= q[2] && s <= q[2] + q[3]) || segs[segs.length - 1], f = g[3] ? (s - g[2]) / g[3] : 0;
    d.position.set(g[0][0] + (g[1][0] - g[0][0]) * f, y, g[0][1] + (g[1][1] - g[0][1]) * f);
  });
  put(0); K.tick((dt, t) => put(t));
  return K.g(...dots);
}
/* the copper wiring above the circuits: a see-through layer of wires, lifted off when the model is opened up */
function metal(K, w, d, seed, y = 2.2){
  const T = K.T, R = rng(seed), ch = Math.max(64, Math.round(1024 * d / w));
  const tex = K.canvas(1024, ch, (x, W, H) => {
    x.clearRect(0, 0, W, H); x.lineCap = 'round';
    for (let i = 0; i < 120; i++){
      const horiz = R() < .5; x.strokeStyle = `rgba(${200 + R() * 40 | 0},${120 + R() * 40 | 0},${60 + R() * 30 | 0},.85)`; x.lineWidth = 1.5 + R() * 3;
      const px = R() * W, py = R() * H, len = 40 + R() * 260;
      x.beginPath(); x.moveTo(px, py); horiz ? x.lineTo(px + len, py) : x.lineTo(px, py + len); x.stroke();
      x.fillStyle = 'rgba(230,200,140,.9)'; x.fillRect((horiz ? px + len : px) - 2, (horiz ? py : py + len) - 2, 4, 4);
    }
  });
  const mat = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .25, metalness: .85, roughness: .3, side: T.DoubleSide });
  const p = K.at(K.plane(w, d, mat), 0, y, 0, -PI / 2, 0, 0); p.userData.see = true; p.castShadow = false;
  return p;
}
/* bits: cubes that light up when they hold 1 */
function bitMats(K, on = 0x5db2ff){
  return [new K.T.MeshStandardMaterial({ color: 0x223049, roughness: .45, metalness: .2 }),
    new K.T.MeshStandardMaterial({ color: on, emissive: on, emissiveIntensity: 1.6, roughness: .4 })];
}
function bitRow(K, n, x0, dx, z, y, mats, size = .62){
  const geo = new K.T.BoxGeometry(size, size * .8, size);
  return Array.from({ length: n }, (_, j) => K.at(K.mesh(geo, mats[0]), x0 + j * dx, y, z));
}
const setBits = (cubes, mats, value) => cubes.forEach((c, j) => { c.material = mats[(value >> (cubes.length - 1 - j)) & 1]; });

/* ---------------- ALU ---------------- */
export function alu(K){
  const { g } = K, W = 26, D = 18;
  const fl = floor(K, W, D);
  /* operand registers A and B along the back, each 16 bits */
  const regs = place(block(K, 18.2, 3.6, .25, '#2f6fb0', '', 'rows'), 0, -6.3);
  const mats = bitMats(K), yb = Y0 + .25 + .3;
  const rowA = bitRow(K, 16, -7.5, 1.0, -7.2, yb, mats), rowB = bitRow(K, 16, -7.5, 1.0, -5.4, yb, mats);
  const capA = caption(K, 'A', -9.6, -7.2, 1.2), capB = caption(K, 'B', -9.6, -5.4, 1.2);
  /* the parts that do the work, and the operation decoder that chooses between them */
  const ctrl = place(block(K, 3.4, 4.4, .9, '#6a4bb0', 'OP'), -10.9, -.4);
  const adder = place(block(K, 15, 2.2, .8, '#b5652a', 'ADDER  (ARITHMETIC)'), -.4, -1.9);
  const logic = place(block(K, 5.4, 2.6, .8, '#3f8f5a', 'LOGIC'), -5.0, 1.7);
  const shift = place(block(K, 4.4, 2.6, .8, '#2a8a8a', 'SHIFT', 'cross'), .5, 1.7);
  const cmp = place(block(K, 3.8, 2.6, .8, '#8a6a2a', 'COMPARE'), 5.3, 1.7);
  const mux = place(block(K, 13.6, 1.8, .7, '#a04a6a', 'RESULT MULTIPLEXER', 'lines'), -1.2, 4.6);
  const flags = place(block(K, 4.2, 2.2, .5, '#9a7a1e', ''), 9.2, 4.6);
  const flagLeds = ['#e5533d', '#f2b705', '#3cb44b', '#5db2ff'].map((c, i) => K.at(K.cyl(.32, .32, .3, K.glow(parseInt(c.slice(1), 16), i % 2 ? .3 : 2.2), 20), 7.8 + i * .95, Y0 + .65, 4.6));
  const flagCap = caption(K, 'Z    C    S    O', 9.2, 6.2, 4.4, .42);
  /* buses: copper from the registers to the units, the units to the multiplexer, and the result out */
  const cu = K.copper(), cl = K.glow(0x8b6cf0, .6);
  const buses = g(...[-6, -2, 2, 6].map(x => strip(K, x, -4.5, x, -3.0, .35, cu)),
    ...[-5.0, .5, 5.3].map(x => strip(K, x, 3.0, x, 3.7, .35, cu)), strip(K, -8.6, -.8, -8.6, 3.7, .35, cu), strip(K, -8.6, 3.7, -8.0, 3.7, .35, cu),
    strip(K, 5.5, 4.6, 7.1, 4.6, .3, cu), strip(K, -1.2, 5.5, -1.2, 9, .5, cu), strip(K, -9.2, -.1, 7.2, -.1, .14, cl), strip(K, -9.2, .2, 7.2, .2, .14, cl));
  const out = caption(K, 'RESULT', -3.4, 8.0, 3, .45);
  /* data moving: operands down into the adder, the carry rippling along it, the result out, control signals */
  const flows = g(flow(K, [[-2, -4.5], [-2, -3.0]], '#7cc4ff', 2, 1.2), flow(K, [[2, -4.5], [2, -3.0]], '#7cc4ff', 2, 1.2),
    flow(K, [[7, -.75], [-7.8, -.75]], '#ffb23a', 6, 3.2, Y0 + .95), flow(K, [[-1.2, 5.5], [-1.2, 9]], '#34d399', 3, 1.6),
    flow(K, [[-9.2, .05], [7.2, .05]], '#b49bff', 5, 4));
  let step = -1;
  const A = [0x5a3c, 0x1234, 0xbeef, 0x00ff], B = [0x0f0f, 0x4321, 0x1001, 0xff00];
  const show = t => { const s = Math.floor(t / 2.2) % 4; if (s === step) return; step = s; setBits(rowA, mats, A[s]); setBits(rowB, mats, B[s]); };
  show(0); K.tick((dt, t) => show(t));
  const wires = metal(K, W - .4, D - .4, 211, 2.4); K.ex(wires, 0, 7, -2);
  K.label('alu-registers', regs, 9.6, .2, 0, false, 'Operand registers');
  K.label('alu-control', ctrl, 0, .5, 0);
  K.label('arithmetic-unit', adder, 3.5, .45, 0);
  K.label('logic-unit', logic, 0, .45, 0);
  K.label('shifter', shift, 0, .45, 0);
  K.label('comparator', cmp, 0, .45, 0);
  K.label('multiplexer', mux, 3, .4, 0);
  K.label('flag-logic', flags, 0, .5, -.6);
  const m = g(fl, regs, ...rowA, ...rowB, capA, capB, ctrl, adder, logic, shift, cmp, mux, flags, ...flagLeds, flagCap, buses, out, flows, wires);
  m.userData.view = [.35, 1.15, 1];
  return m;
}

/* ---------------- Logic unit: the gates, each with its transistors under it ---------------- */
function gateShape(K, kind){
  const s = K.shape();
  if (kind === 'not'){ s.moveTo(-1, -1); s.lineTo(.8, 0); s.lineTo(-1, 1); s.lineTo(-1, -1); return s; }
  if (/^(and|nand)$/.test(kind)){ s.moveTo(-1, -1); s.lineTo(0, -1); s.absarc(0, 0, 1, -PI / 2, PI / 2, false); s.lineTo(-1, 1); s.lineTo(-1, -1); return s; }
  s.moveTo(-1, -1); s.quadraticCurveTo(.4, -1, 1.2, 0); s.quadraticCurveTo(.4, 1, -1, 1); s.quadraticCurveTo(-.45, 0, -1, -1); return s;   /* or, nor, xor, xnor */
}
const TIP = { and: 1, nand: 1, or: 1.2, nor: 1.2, xor: 1.2, xnor: 1.2, not: .8 };
const TRANSISTORS = { not: 2, nand: 4, nor: 4, and: 6, or: 6, xor: 8, xnor: 8 };
const TRUTH = { and: (a, b) => a & b, or: (a, b) => a | b, not: a => 1 - a, nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b), xor: (a, b) => a ^ b, xnor: (a, b) => 1 - (a ^ b) };
const GATE_COLOUR = { and: '#3f8f5a', or: '#2f6fb0', not: '#8a6a2a', nand: '#b5652a', nor: '#6a4bb0', xor: '#2a8a8a', xnor: '#a04a6a' };
export function logicUnit(K){
  const { g, at, box, cyl } = K, T = K.T, W = 22, D = 14;
  const fl = floor(K, W, D), cu = K.copper();
  const ledMat = () => new T.MeshStandardMaterial({ color: 0x2a2f36, emissive: 0x34d399, emissiveIntensity: 0, roughness: .4 });
  const lit = (m, on) => { m.emissiveIntensity = on ? 2.6 : 0; m.color.setHex(on ? 0x34d399 : 0x2a2f36); };
  const gates = [], parts = [];
  const spots = [['and', -7.5, -3.2], ['or', -2.5, -3.2], ['not', 2.5, -3.2], ['nand', 7.5, -3.2], ['nor', -5, 3.0], ['xor', 0, 3.0], ['xnor', 5, 3.0]];
  spots.forEach(([kind, x, z]) => {
    const pad = place(block(K, 4.4, 4.6, .14, '#263042', '', 'cells'), x, z);
    const name = caption(K, kind.toUpperCase(), x, z + 1.75, 2.6, .5);
    /* the transistors that make the gate: the top row lets current up from the supply (p-type), the bottom row down to ground (n-type) */
    const n = TRANSISTORS[kind], tr = [];
    for (let i = 0; i < n; i++){ const p = i < n / 2, k = p ? i : i - n / 2, cols = n / 2;
      tr.push(at(box(.55, .28, .75, K.plastic(p ? 0xc2607a : 0x4a7ad0, .45)), x + (k - (cols - 1) / 2) * .78, Y0 + .14 + .14, z + (p ? -.55 : .55)));
      tr.push(at(box(.12, .32, .95, K.metal(0xd0d4d8, .3)), x + (k - (cols - 1) / 2) * .78, Y0 + .14 + .16, z + (p ? -.55 : .55))); }
    /* the gate's symbol, lifted off its transistors when opened up */
    const sym = g(K.extrude(gateShape(K, kind), .45, K.plastic(parseInt(GATE_COLOUR[kind].slice(1), 16), .4), .06, 2));
    sym.children[0].rotation.x = -PI / 2;
    if (/^(nand|nor|xnor|not)$/.test(kind)) sym.add(at(cyl(.2, .2, .45, K.plastic(parseInt(GATE_COLOUR[kind].slice(1), 16), .4), 20), TIP[kind] + .2, .22, 0));
    if (/^(xor|xnor)$/.test(kind)){ const bs = K.shape(); bs.moveTo(-1.42, -1); bs.quadraticCurveTo(-.86, 0, -1.42, 1); bs.lineTo(-1.28, 1); bs.quadraticCurveTo(-.72, 0, -1.28, -1); bs.lineTo(-1.42, -1);
      const back = K.extrude(bs, .45, K.plastic(parseInt(GATE_COLOUR[kind].slice(1), 16), .4), 0); back.rotation.x = -PI / 2; sym.add(back); }
    sym.scale.setScalar(.85); sym.position.set(x, Y0 + .2, z - .1);
    K.ex(sym, 0, 2.8, 0);
    /* wires: inputs in from the left, the output out to the right, each with a light that shows 1 */
    const ins = kind === 'not' ? [0] : [-.5, .5], inM = ins.map(ledMat), outM = ledMat();
    const wires = g(...ins.map(dz => strip(K, x - 2.05, z - .1 + dz, x - .8, z - .1 + dz, .14, cu)), strip(K, x + (TIP[kind] + .4) * .85, z - .1, x + 2.05, z - .1, .14, cu));
    const leds = g(...ins.map((dz, i) => at(cyl(.2, .2, .2, inM[i], 16), x - 1.95, Y0 + .25, z - .1 + dz)), at(cyl(.26, .26, .2, outM, 16), x + 1.92, Y0 + .25, z - .1));
    gates.push({ kind, inM, outM, ins: ins.length });
    K.label(kind + '-gate', sym, 0, .8, 0);
    parts.push(pad, name, ...tr, sym, wires, leds);
  });
  /* the inputs step through 00, 01, 10, 11, and every output lights by its gate's truth table */
  let step = -1;
  const show = t => { const s = Math.floor(t / 1.5) % 4; if (s === step) return; step = s; const a = s >> 1 & 1, b = s & 1;
    gates.forEach(G => { lit(G.inM[0], a); if (G.ins > 1) lit(G.inM[1], b); lit(G.outM, TRUTH[G.kind](a, b)); }); };
  show(3.1); K.tick((dt, t) => show(t));
  const legend = caption(K, 'inputs step through 00 · 01 · 10 · 11', 0, 6.4, 12, .42, '#93a3b4');
  const m = g(fl, ...parts, legend);
  m.userData.view = [.15, 1.35, 1];
  return m;
}

/* ---------------- Registers: the register file ---------------- */
export function registers(K){
  const { g } = K, W = 24, D = 15;
  const fl = floor(K, W, D), cu = K.copper();
  const names = ['AX', 'BX', 'CX', 'DX', 'SI', 'DI', 'BP', 'SP'], mats = bitMats(K), rows = [], cubes = [];
  names.forEach((nm, i) => {
    const z = -5.25 + i * 1.5;
    const slab = place(block(K, 13.6, 1.1, .18, '#2f6fb0', '', 'lines'), .6, z);
    const bits = bitRow(K, 16, -5.4, .8, z, Y0 + .18 + .26, mats, .56);
    const label = caption(K, nm, -7.6, z, 1.6, .55, '#e7eef5');
    const row = g(slab, ...bits, label);
    K.ex(row, 0, .3 + i * .25, (i - 3.5) * 1.1);          /* opened up, the registers spread apart */
    rows.push(row); cubes.push(bits);
  });
  /* the write port on the left, two read ports on the right, and their select lines */
  const ports = g(place(block(K, 1.4, 12.6, .5, '#6a4bb0', 'WRITE', 'rows'), -10.2, 0), place(block(K, 1.4, 12.6, .5, '#3f8f5a', 'READ A', 'rows'), 9.0, 0),
    place(block(K, 1.4, 12.6, .5, '#2a8a8a', 'READ B', 'rows'), 10.7, 0));
  const lines = g(...names.map((_, i) => strip(K, -9.5, -5.25 + i * 1.5, -8.6, -5.25 + i * 1.5, .16, cu)), ...names.map((_, i) => strip(K, 7.4, -5.25 + i * 1.5, 8.3, -5.25 + i * 1.5, .16, cu)));
  const flows = g(flow(K, [[-11.8, -6.8], [-10.2, -6.8]], '#b49bff', 2, 1.2), flow(K, [[9.0, 6.6], [9.0, 7.4]], '#34d399', 2, .8), flow(K, [[10.7, 6.6], [10.7, 7.4]], '#34d399', 2, .8));
  /* now and then a register is written: its bits change */
  const vals = [0x5a3c, 0x0042, 0x1234, 0xbeef, 0x00ff, 0x8001, 0x7ffe, 0xfff0];
  vals.forEach((v, i) => setBits(cubes[i], mats, v));
  let step = -1;
  K.tick((dt, t) => { const s = Math.floor(t / 1.6); if (s === step) return; step = s; const i = s % 8; vals[i] = (vals[i] * 75 + 74) & 0xffff; setBits(cubes[i], mats, vals[i]); });
  const wires = metal(K, W - .4, D - .4, 223, 2.0); K.ex(wires, 0, 8, -3);
  K.label('d-flip-flop', cubes[0][15], 0, .35, 0, false, 'One bit: a D flip-flop');
  const m = g(fl, ...rows, ports, lines, flows, wires);
  m.userData.view = [.3, 1.2, 1];
  return m;
}

/* ---------------- Cache: L1, L2 and L3 around the cores ---------------- */
export function cache(K){
  const { g } = K, W = 26, D = 18;
  const fl = floor(K, W, D), cu = K.copper();
  const cores = [], l1s = [], l2s = [];
  [-8.4, -2.8, 2.8, 8.4].forEach(x => {
    cores.push(place(block(K, 3.6, 3.0, .9, '#b5652a', 'CORE'), x, -6.6));
    l1s.push(g(place(block(K, 1.6, 1.3, .6, '#5d8fd6', 'L1i'), x - .95, -4.2), place(block(K, 1.6, 1.3, .6, '#5d8fd6', 'L1d'), x + .95, -4.2)));
    l2s.push(place(block(K, 4.8, 1.8, .5, '#4a6fa0', 'L2'), x, -2.4));
  });
  const tags = place(block(K, 22.6, 1.0, .35, '#8a5a9a', 'TAGS: WHICH ADDRESSES ARE HELD', 'lines'), 0, -.6);
  const l3 = place(block(K, 22.6, 7.2, .3, '#55607a', 'L3  (SHARED BY ALL CORES)'), 0, 4.2);
  /* opened up, each level rises to its own height: L3 at the bottom, then L2, L1 and the cores on top */
  const coreG = g(...cores), l1G = g(...l1s), l2G = g(...l2s);
  K.ex(coreG, 0, 8.5, -3); K.ex(l1G, 0, 6.2, -2.2); K.ex(l2G, 0, 3.8, -1.2); K.ex(tags, 0, 1.6, -.3);
  const buses = g(...[-8.4, -2.8, 2.8, 8.4].flatMap(x => [strip(K, x, -5.1, x, -4.85, .5, cu), strip(K, x, -3.55, x, -3.3, .5, cu), strip(K, x, -1.5, x, -.1, .5, cu)]));
  const flows = g(...[-8.4, 2.8].map(x => flow(K, [[x + .4, 1.0], [x + .4, -1.5], [x + .4, -3.3], [x + .4, -5.1]], '#7cc4ff', 3, 2.2)));
  const legend = caption(K, 'smaller and faster near the core  ·  bigger and slower further away', 0, 8.4, 18, .42, '#93a3b4');
  const wires = metal(K, W - .4, D - .4, 233, 2.0); K.ex(wires, 0, 12, -4);
  K.label('cache-l1', l1s[1].children[1], 0, .35, 0);
  K.label('cache-l2', l2s[2], 0, .3, 0);
  K.label('cache-l3', l3, 6, .2, 0);
  K.label('cache-tags', tags, -8, .2, 0);
  const m = g(fl, coreG, l1G, l2G, tags, l3, buses, flows, legend, wires);
  m.userData.view = [.3, 1.05, 1];
  return m;
}

/* ---------------- Control unit ---------------- */
export function controlUnit(K){
  const { g } = K, W = 26, D = 18;
  const fl = floor(K, W, D), cu = K.copper();
  const mats = bitMats(K, 0xb49bff), mPC = bitMats(K, 0x34d399);
  /* the program counter (where the next instruction is) and the instruction register (the one being run) */
  const pcSlab = place(block(K, 13.6, 1.2, .18, '#3f8f5a', '', 'lines'), 1.2, -7.0), pc = bitRow(K, 16, -4.8, .8, -7.0, Y0 + .44, mPC, .56);
  const irSlab = place(block(K, 13.6, 1.2, .18, '#6a4bb0', '', 'lines'), 1.2, -5.2), ir = bitRow(K, 16, -4.8, .8, -5.2, Y0 + .44, mats, .56);
  const capPC = caption(K, 'PROGRAM COUNTER', -9.6, -7.0, 5.2, .45), capIR = caption(K, 'INSTRUCTION', -9.6, -5.2, 5.2, .45);
  const clk = place(block(K, 2.6, 2.6, .7, '#8a6a2a', 'CLK'), 10.8, -6.1);
  const decoder = place(block(K, 8.4, 3.2, .9, '#7a4fc0', 'DECODER'), -4.6, -1.4);
  const rom = place(block(K, 7.6, 5.2, .8, '#5a4a9a', 'MICROCODE', 'cells'), 5.6, -.4);
  /* control lines fan out to the rest of the CPU, each pulse telling one part what to do this tick */
  const cl = K.glow(0x8b6cf0, .7), targets = [['ALU', -8.5], ['REGISTERS', -2.8], ['MEMORY', 2.8], ['BUS', 8.5]];
  const lines = g(...targets.flatMap(([, x]) => [strip(K, x, 3.4, x, 7.0, .16, cl), strip(K, x + .5, 3.4, x + .5, 7.0, .16, cl)]),
    strip(K, -8.5, 3.4, 9.0, 3.4, .16, cl), strip(K, -4.6, .2, -4.6, 3.4, .3, cu), strip(K, 5.6, 2.2, 5.6, 3.4, .3, cu),
    strip(K, -4.6, -4.6, -4.6, -3.0, .3, cu), strip(K, 9.5, -6.1, 8.0, -6.1, .2, cu));
  const caps = g(...targets.map(([t, x]) => caption(K, t + '  ▸', x + .25, 8.0, 4.2, .42, '#c9d4e3')));
  const pulses = g(...targets.map(([, x], i) => flow(K, [[-4.6, .2], [-4.6, 3.4], [x, 3.4], [x, 7.0]], '#b49bff', 2, 3.5 + i * .3)));
  /* the program counter counts up; the instruction register takes in the next instruction */
  let step = -1, count = 0x0100;
  const prog = [0x8b46, 0x0304, 0x89c3, 0xeb05, 0x50e8];
  const show = t => { const s = Math.floor(t / 1.4); if (s === step) return; step = s; count = 0x0100 + (s % 64) * 2; setBits(pc, mPC, count); setBits(ir, mats, prog[s % prog.length]); };
  show(0); K.tick((dt, t) => show(t));
  const wires = metal(K, W - .4, D - .4, 241, 2.2); K.ex(wires, 0, 7.5, -2);
  K.label('decoder', decoder, 0, .5, 0);
  K.label('clock', clk, 0, .4, 0);
  K.label('alu', caps.children[0], 0, 0, 0, false, 'To the ALU');
  K.label('registers', caps.children[1], 0, 0, 0, false, 'To the registers');
  const m = g(fl, pcSlab, ...pc, irSlab, ...ir, capPC, capIR, clk, decoder, rom, lines, caps, pulses, wires);
  m.userData.view = [.3, 1.15, 1];
  return m;
}

/* ---------------- DRAM chip: the package, and the die inside it ---------------- */
export function dram(K){
  const { g, at, box } = K, T = K.T, W = 24, D = 15;
  const fl = floor(K, W, D), cu = K.copper();
  const banks = [], rowDec = [], sense = [];
  [-3.4, 2.0].forEach(z => [-7.2, -2.4, 2.4, 7.2].forEach(x => {
    banks.push(place(block(K, 3.4, 3.4, .45, '#3d6a8a', '', 'cells'), x + .35, z));
    rowDec.push(place(block(K, .55, 3.4, .55, '#b5652a', '', 'rows'), x - 1.75, z));
    sense.push(place(block(K, 3.4, .5, .5, '#2a8a8a', '', 'lines'), x + .35, z + (z < 0 ? 2.05 : -2.05)));
  }));
  const colIO = place(block(K, 19.6, .7, .4, '#8a6a2a', 'COLUMN DECODER AND I/O', 'lines'), 0, -.7);
  const control = place(block(K, 2.0, 8.6, .6, '#6a4bb0', 'CONTROL', 'cells'), -10.6, -.6);
  const io = g(place(block(K, 17, 1.2, .4, '#4a5468', 'DATA I/O · DLL', 'lines'), 0, 5.9),
    K.inst(new T.BoxGeometry(.5, .08, .5), K.gold(), Array.from({ length: 20 }, (_, i) => [-9.5 + i * 1.0, Y0 + .04, 6.95])));
  const flows = g(flow(K, [[-.2, 4.1], [-.2, -.35]], '#34d399', 3, 2), flow(K, [[-9.6, -.7], [9.6, -.7]], '#ffb23a', 5, 4.5, Y0 + .6));
  /* the package around the die: black plastic, the maker's marks, solder balls underneath; it lifts off */
  const top = K.print(W + 1, D + 1, (x, w, h, s) => { x.fillStyle = '#17191c'; x.fillRect(0, 0, w, h); x.fillStyle = '#a9b1ba';
    x.font = K.font(1.8 * s, 800, true); x.fillText('DDR5  16Gb', 1.6 * s, 4 * s); x.font = K.font(1.0 * s, 600, true); x.fillText('2G x8  ·  6400 MT/s', 1.6 * s, 6 * s);
    x.fillText('X5Y2-26  K4RAH', 1.6 * s, 7.8 * s); x.beginPath(); x.arc(1.6 * s, (h / s - 1.6) * s, .5 * s, 0, 7); x.fillStyle = '#0c0d0f'; x.fill(); }, { mat: { roughness: .5 } });
  const side = K.plastic(0x17191c, .5);
  const pkg = at(K.mesh(new T.BoxGeometry(W + 1, 2.2, D + 1), [side, side, top, side, side, side]), 0, Y0 + 1.1, 0);
  const balls = K.inst(new T.SphereGeometry(.3, 10, 8), K.metal(0xc8ccd0, .3), Array.from({ length: 78 }, (_, i) => [-9 + (i % 13) * 1.5, -.15, -5.5 + Math.floor(i / 13) * 2.2]));
  K.ex(pkg, 0, 7, -19);
  K.label('dram-banks', banks[1], 0, .3, 0, true, 'Memory bank (cells)');
  K.label('dram-row-decoder', rowDec[2], 0, .35, 0, true);
  K.label('dram-sense-amps', sense[6], 0, .3, 0, true);
  K.label('dram-column-io', colIO, 6, .25, 0, true);
  K.label('dram-control', control, 0, .35, 0, true);
  K.label('dram-io', io.children[0], 4, .25, 0, true);
  K.label('memory-cells', banks[5], 0, .3, 0, true);
  const m = g(fl, balls, ...banks, ...rowDec, ...sense, colIO, control, io, flows, pkg);
  m.userData.view = [.3, 1.1, 1];
  return m;
}
