// Plays a scripted tour of gebed in headless Chromium and saves the frames.
//
//   node record.mjs CDP_PORT APP_PORT FRAMES_DIR [TOUR]
//
// TOUR is a module under demo/tours that plays the steps (default overview).
//
// The page gets two overlays: the keys being pressed and a one-line caption.
// Frames are PNGs; frames.txt lists them with how long each was on screen, for
// ffmpeg's concat demuxer.
import fs from "node:fs";

const [, , cdpPort, appPort, framesDir, tourFile = "./tours/overview.mjs"] = process.argv;
const W = 1280;
const H = 720;
const FRAME_MS = 110;

const targets = await (await fetch(`http://127.0.0.1:${cdpPort}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let nextId = 0;
const pending = new Map();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) pending.get(d.id)(d);
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const id = ++nextId;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ------------------------------------------------------------------ frames
const frames = [];
let recording = false;
async function capture() {
  let n = 0;
  while (recording) {
    const t0 = Date.now();
    const r = await send("Page.captureScreenshot", { format: "png" });
    const name = `f${String(++n).padStart(5, "0")}.png`;
    fs.writeFileSync(`${framesDir}/${name}`, Buffer.from(r.result.data, "base64"));
    frames.push({ name, at: t0 });
    await sleep(Math.max(0, FRAME_MS - (Date.now() - t0)));
  }
}
function writeList() {
  const lines = [];
  frames.forEach((f, i) => {
    const next = frames[i + 1] ? frames[i + 1].at : f.at + FRAME_MS;
    lines.push(`file '${f.name}'`, `duration ${((next - f.at) / 1000).toFixed(3)}`);
  });
  lines.push(`file '${frames[frames.length - 1].name}'`); // concat needs the last file repeated
  fs.writeFileSync(`${framesDir}/frames.txt`, lines.join("\n") + "\n");
}

// ------------------------------------------------------------------- input
const SHIFTED = new Set([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ<>?+{}:\"~!@#$%^&*()_|"]);
const CODES = { Enter: 13, Escape: 27, Backspace: 8, Tab: 9, " ": 32, ArrowUp: 38, ArrowDown: 40 };
async function press(k, mods = 0) {
  const code = CODES[k] ?? k.toUpperCase().charCodeAt(0);
  const text = k === "Enter" ? "\r" : k.length === 1 ? k : undefined;
  const m = mods | (SHIFTED.has(k) ? 8 : 0);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code: k, windowsVirtualKeyCode: code, modifiers: m, text });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code: k, windowsVirtualKeyCode: code, modifiers: m });
}
// keys("g t") presses g then t; "SPC" is the space bar.
async function keys(seq, gap = 330) {
  for (const k of seq.split(" ")) {
    await press(k === "SPC" ? " " : k);
    await sleep(gap);
  }
}
async function type(text, gap = 55) {
  for (const ch of text) {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: ch, text: ch, unmodifiedText: ch });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: ch });
    await sleep(gap);
  }
}
const ctrlEnter = () => press("Enter", 2);
const run = (js) => send("Runtime.evaluate", { expression: js, returnByValue: true });
// Save the page as demo/screens/<name>.png, for the README.
const shot = async (name) => {
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(new URL(`./screens/${name}.png`, import.meta.url), Buffer.from(r.result.data, "base64"));
};

// Overlays live in the page, above the app, and never take mouse or keyboard input.
async function installOverlays() {
  await run(`(() => {
    const css = document.createElement('style');
    css.textContent = \`
      #kc { position: fixed; right: 14px; bottom: 14px; display: flex; gap: 6px; z-index: 99999; pointer-events: none; }
      #kc span { font: 600 15px ui-monospace, monospace; background: #f9e2af; color: #1e1e2e; padding: 4px 10px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.5); }
      #ptr { position: fixed; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; border: 3px solid #f9e2af; z-index: 99999; pointer-events: none; opacity: 0; transition: left .5s, top .5s, opacity .2s; }
      #ptr.hit { animation: hit .5s; } @keyframes hit { 50% { transform: scale(1.8); } }
      #cap { position: fixed; left: 50%; transform: translateX(-50%); bottom: 14px; z-index: 99999; pointer-events: none; font: 600 16px ui-sans-serif, system-ui, sans-serif; background: rgba(17,17,27,.92); color: #cdd6f4; padding: 7px 16px; border-radius: 999px; border: 1px solid #585b70; box-shadow: 0 4px 16px rgba(0,0,0,.5); opacity: 0; transition: opacity .25s; white-space: nowrap; }
    \`;
    document.head.appendChild(css);
    const kc = document.createElement('div'); kc.id = 'kc'; document.body.appendChild(kc);
    const cap = document.createElement('div'); cap.id = 'cap'; document.body.appendChild(cap);
    const ptr = document.createElement('div'); ptr.id = 'ptr'; document.body.appendChild(ptr);
    window.__ptr = (x, y, hit) => { ptr.style.opacity = 1; ptr.style.left = x + 'px'; ptr.style.top = y + 'px'; if (hit) { ptr.classList.remove('hit'); void ptr.offsetWidth; ptr.classList.add('hit'); } };
    const names = { ' ': 'SPC', Enter: '⏎', Escape: 'Esc', Backspace: '⌫', Tab: 'Tab' };
    document.addEventListener('keydown', (e) => {
      if (e.key.length > 1 && !names[e.key]) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') { if (!(e.key === 'Enter' || e.key === 'Escape' || e.key === 'Tab')) return; }
      const s = document.createElement('span');
      s.textContent = (e.ctrlKey ? 'Ctrl+' : '') + (names[e.key] || e.key);
      kc.appendChild(s);
      while (kc.children.length > 4) kc.removeChild(kc.firstChild);
      setTimeout(() => s.remove(), 1500);
    }, true);
    window.__cap = (t) => { cap.textContent = t; cap.style.opacity = t ? 1 : 0; };
  })()`);
}
const caption = (t) => run(`window.__cap(${JSON.stringify(t)})`);
const hidePointer = () => run(`document.getElementById('ptr').style.opacity = 0`);
// The centre of the rings box whose text contains `text`, in page pixels.
async function boxAt(text) {
  const r = await run(`(() => {
    const g = [...document.querySelectorAll('.rk-svg g')].find((g) => g.textContent.includes(${JSON.stringify(text)}));
    if (!g) return null;
    g.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return true;
  })()`);
  if (!r.result.result.value) throw new Error(`no rings box with ${text}`);
  await sleep(900); // the smooth scroll settles
  return (await run(`(() => {
    const g = [...document.querySelectorAll('.rk-svg g')].find((g) => g.textContent.includes(${JSON.stringify(text)}));
    const b = g.querySelector('rect').getBoundingClientRect();
    return [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)];
  })()`)).result.result.value;
}
// Double click at x,y with the pointer overlay showing where.
async function doubleClick([x, y]) {
  await run(`window.__ptr(${x}, ${y}, false)`);
  await sleep(700);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  for (const n of [1, 2]) {
    await run(`window.__ptr(${x}, ${y}, true)`);
    await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: n });
    await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: n });
    await sleep(130);
  }
}
const scrollPane = (dy) => run(`document.querySelector('.rk-pane').scrollBy({ top: ${dy}, behavior: 'smooth' })`);
// The centre of the element an expression finds, in page pixels.
async function centerOf(expr) {
  const v = (await run(`(() => { const e = ${expr}; if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)]; })()`)).result.result.value;
  if (!v) throw new Error(`nothing at ${expr}`);
  return v;
}
// One click at x,y with the pointer overlay showing where.
async function click([x, y]) {
  await run(`window.__ptr(${x}, ${y}, false)`);
  await sleep(650);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await run(`window.__ptr(${x}, ${y}, true)`);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
}
// Move the pointer to x,y without clicking: hover effects show.
async function hover([x, y]) {
  await run(`window.__ptr(${x}, ${y}, false)`);
  await sleep(500);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
}
const view = async () => (await run(`document.querySelector('.tab.current .tabname')?.textContent`)).result.result.value;

// ------------------------------------------------------------------- tour
await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: `http://127.0.0.1:${appPort}/` });
// The server warms every repo in the background; asking for a search waits for it.
await fetch(`http://127.0.0.1:${appPort}/api/search?mode=exact&q=token`);
for (const { name } of await (await fetch(`http://127.0.0.1:${appPort}/api/repos`)).json()) await fetch(`http://127.0.0.1:${appPort}/api/repos/${name}/metrics`);
await sleep(2500); // the app loads
await installOverlays();

// next(caption, hold): step to the next view, then say what it is
async function next(text, hold) {
  await keys("g t", 220);
  await caption(text);
  await sleep(hold);
}

recording = true;
const capturing = capture();

const tour = (await import(new URL(tourFile, import.meta.url))).default;
await tour({ sleep, keys, type, press, ctrlEnter, run, caption, hidePointer, boxAt, doubleClick, scrollPane, centerOf, click, hover, view, next, shot });

recording = false;
await capturing;
writeList();
console.log(`${frames.length} frames over ${((frames[frames.length - 1].at - frames[0].at) / 1000).toFixed(1)} s; last view ${await view()}`);
ws.close();
