const stage = document.getElementById('stage');
const cat = window.createCat(stage, { coat: 'orange-white', sleepMinutes: 2 });
cat.setOptions({ followKeys: true, showKeyboard: true, showMouse: true, everywhere: true });

window.catAPI.onApplySettings((s) => {
  if (s.coat) cat.setOptions({ coat: s.coat });
  if (s.eyeColor !== undefined) cat.setOptions({ eyeColor: s.eyeColor });
  if (s.boardColor !== undefined) cat.setOptions({ boardColor: s.boardColor });
  if (s.keyColor !== undefined) cat.setOptions({ keyColor: s.keyColor, mouseColor: s.keyColor });
  if (s.hidden !== undefined) cat.setOptions({ capLetters: !s.hidden, keyLabels: !s.hidden });
});

let interactive = false;
function headHit(clientX, clientY) {
  const r = stage.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const x = (clientX - r.left) / r.width;
  const y = (clientY - r.top) / r.height;
  const dx = (x - 0.5) / 0.3;
  const dy = (y - 0.36) / 0.34;
  return dx * dx + dy * dy <= 1;
}
window.addEventListener('mousemove', (e) => {
  const hit = headHit(e.clientX, e.clientY);
  if (hit !== interactive) {
    interactive = hit;
    window.catAPI.setInteractive(hit);
  }
});

const pressed = new Set();
const mousePressed = new Set();
let targetX = 0, targetY = 0, curX = 0, curY = 0, moved = false;
let lastSX = null, lastSY = null;
const PAD = 16, K = 0.0002;
const toy = { x: 0, z: 0 };
window.__toy = { x: 0, z: 0 };
const TOY_S = 0.01;
function setToy(dx, dy) {
  toy.x = Math.max(-0.8, Math.min(0.8, toy.x + dx * TOY_S));
  toy.z = Math.max(-0.8, Math.min(0.8, toy.z + dy * TOY_S));
  window.__toy = { x: toy.x, z: toy.z };
}
function toCode(name) {
  if (!name) return null;
  if (name === 'Shift') return 'ShiftLeft';
  if (name === 'Alt') return 'AltLeft';
  if (name === 'Control' || name === 'Ctrl') return 'ControlLeft';
  if (name === 'CtrlRight') return 'ControlRight';
  if (/^[A-Z]$/.test(name)) return 'Key' + name;
  if (/^[0-9]$/.test(name)) return 'Digit' + name;
  if (name === 'Space') return 'Space';
  if (name === 'Enter') return 'Enter';
  if (name.startsWith('Arrow')) return name;
  return name;
}

function tick() {
  curX += (targetX - curX) * 0.08;
  curY += (targetY - curY) * 0.08;
  cat.lookAt(curX, curY);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

window.catAPI.onInput((data) => {
  if (data.type === 'mousemove') {
    targetX = Math.max(-PAD, Math.min(PAD, data.x * 12));
    targetY = Math.max(-PAD, Math.min(PAD, data.y * 12));
    const dx = lastSX === null ? 0 : data.sx - lastSX;
    const dy = lastSY === null ? 0 : data.sy - lastSY;
    if (cat.moveMouse) cat.moveMouse(-dx, -dy);
    lastSX = data.sx; lastSY = data.sy;
    return;
  }
  if (data.type === 'mousedown' || data.type === 'mouseup') {
    const button = data.button === 1 ? 'left' : data.button === 2 ? 'right' : null;
    if (!button) return;
    if (data.type === 'mousedown') mousePressed.add(button);
    else mousePressed.delete(button);
    cat.setInput(pressed, mousePressed);
    return;
  }
  const code = toCode(data.key);
  if (!code) return;
  if (data.type === 'keydown') pressed.add(code);
  else pressed.delete(code);
  cat.setInput(pressed, mousePressed);
});