const stage = document.getElementById('stage');
const cat = window.createCat(stage, { coat: 'orange-white', sleepMinutes: 2 });
cat.setOptions({ followKeys: true, showKeyboard: true, showMouse: true, everywhere: true });

window.catAPI.onApplySettings((s) => {
  if (s.coat) cat.setOptions({ coat: s.coat });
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
let targetX = 0, targetY = 0, curX = 0, curY = 0, moved = false;
function toCode(name) {
  if (!name) return null;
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
  if (moved) { cat.mouseMoved(); moved = false; }
  cat.lookAt(curX, curY);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

window.catAPI.onInput((data) => {
  if (data.type === 'mousemove') {
    targetX = Math.max(-16, Math.min(16, data.x * 12));
    targetY = Math.max(-16, Math.min(16, data.y * 12));
    moved = true;
    return;
  }
  const code = toCode(data.key);
  if (!code) return;
  if (data.type === 'keydown') pressed.add(code);
  else pressed.delete(code);
  cat.setInput(pressed, new Set());
});