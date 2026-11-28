const stage = document.getElementById('stage');
const cat = window.createCat(stage, { coat: 'orange-white', sleepMinutes: 2 });
cat.setOptions({ followKeys: true, showKeyboard: true, showMouse: true, everywhere: true });

const closeBtn = document.getElementById('closeBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const cornerSelect = document.getElementById('cornerSelect');
const coatSelect = document.getElementById('coatSelect');

closeBtn.addEventListener('click', () => window.catAPI.close());
settingsBtn.addEventListener('click', () => { settingsPanel.hidden = !settingsPanel.hidden; });
cornerSelect.addEventListener('change', () => window.catAPI.setCorner(cornerSelect.value));
for (const coat of (cat.coats || [])) {
  const opt = document.createElement('option');
  opt.value = coat;
  opt.textContent = coat;
  coatSelect.appendChild(opt);
}
coatSelect.value = 'orange-white';
coatSelect.addEventListener('change', () => cat.setOptions({ coat: coatSelect.value }));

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