const stage = document.getElementById('stage');
const saved = (() => { try { return JSON.parse(localStorage.getItem('lapotype.settings') || '{}'); } catch { return {}; } })();
const cat = window.createCat(stage, { coat: saved.coat || 'orange-white', sleepMinutes: 2 });
cat.setOptions({ followKeys: true, showKeyboard: true, showMouse: true, everywhere: true });

function persist() {
  try { localStorage.setItem('lapotype.settings', JSON.stringify({ coat: currentCoat, corner: cornerSelect.value })); } catch {}
}

const closeBtn = document.getElementById('closeBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const cornerSelect = document.getElementById('cornerSelect');
const coatBtn = document.getElementById('coatBtn');
const coatPanel = document.getElementById('coatPanel');
const coatChips = document.getElementById('coatChips');
const coatName = document.getElementById('coatName');
const coatSwatch = document.getElementById('coatSwatch');

const COATS = {
  'tuxedo':       { label: 'Tuxedo',            colors: ['#151515', '#f8f6ef'] },
  'black-green':  { label: 'Black · green eyes', colors: ['#151515', '#5c9a3a'] },
  'black-blue':   { label: 'Black · blue eyes',  colors: ['#151515', '#74b9ec'] },
  'black-gold':   { label: 'Black · gold eyes',  colors: ['#151515', '#e2a83a'] },
  'orange':       { label: 'Orange tabby',      colors: ['#e9973f', '#f8f6ef'] },
  'tabby':        { label: 'Brown tabby',       colors: ['#a08a6c', '#6b4a2f'] },
  'calico':       { label: 'Calico',            colors: ['#f8f6ef', '#e9973f'] },
  'white':        { label: 'White',             colors: ['#f8f6ef'] },
  'blue':         { label: 'Blue-gray',         colors: ['#8090a0'] },
  'gray-white':   { label: 'Gray & white',      colors: ['#77808b', '#f8f6ef'] },
  'orange-white': { label: 'Orange & white',    colors: ['#e9973f', '#f8f6ef'] },
  'tortie':       { label: 'Tortoiseshell',     colors: ['#3a2a1a', '#c8692c'] },
  'cream':        { label: 'Cream',             colors: ['#f2dcb3'] },
  'custom':       { label: 'Custom',            colors: ['#c8692c', '#f8f6ef'] },
  'silver':       { label: 'Silver',            colors: ['#9aa3aa'] },
  'siamese':      { label: 'Siamese',           colors: ['#e2d6c0', '#4f4232'] }
};
const coatIds = (cat.coats && cat.coats.length) ? cat.coats : Object.keys(COATS);
let currentCoat = coatIds.includes(saved.coat) ? saved.coat : (coatIds.includes('orange-white') ? 'orange-white' : coatIds[0]);

function swatchBg(id) {
  const c = (COATS[id] && COATS[id].colors) || ['#ccc'];
  if (c.length >= 2) return `linear-gradient(135deg, ${c[0]} 0 50%, ${c[1]} 50% 100%)`;
  return c[0];
}

function refreshCoatLabel() {
  const meta = COATS[currentCoat] || { label: currentCoat, colors: ['#ccc'] };
  coatName.textContent = meta.label;
  coatSwatch.style.background = swatchBg(currentCoat);
  [...coatChips.children].forEach(ch => ch.classList.toggle('selected', ch.dataset.coat === currentCoat));
}

for (const id of coatIds) {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'coat-chip';
  chip.dataset.coat = id;
  const sw = document.createElement('span');
  sw.className = 'coat-swatch';
  sw.style.background = swatchBg(id);
  chip.appendChild(sw);
  chip.appendChild(document.createTextNode((COATS[id] && COATS[id].label) || id));
  chip.addEventListener('click', () => selectCoat(id));
  coatChips.appendChild(chip);
}

function selectCoat(id) {
  currentCoat = id;
  cat.setOptions({ coat: id });
  refreshCoatLabel();
  persist();
  closeCoatPanel();
}

function openCoatPanel() {
  coatPanel.hidden = false;
  coatBtn.classList.add('open');
  const r = coatBtn.getBoundingClientRect();
  const spaceBelow = window.innerHeight - r.bottom;
  coatPanel.style.bottom = spaceBelow < 120 ? 'calc(100% + 6px)' : 'auto';
  coatPanel.style.top = spaceBelow < 120 ? 'auto' : 'calc(100% + 6px)';
}
function closeCoatPanel() {
  coatPanel.hidden = true;
  coatBtn.classList.remove('open');
}

coatBtn.addEventListener('click', (e) => { e.stopPropagation(); coatPanel.hidden ? openCoatPanel() : closeCoatPanel(); });
document.addEventListener('click', (e) => { if (!coatPanel.hidden && !e.target.closest('.coat-picker')) closeCoatPanel(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !coatPanel.hidden) closeCoatPanel(); });

closeBtn.addEventListener('click', () => window.catAPI.close());
settingsBtn.addEventListener('click', () => { settingsPanel.hidden = !settingsPanel.hidden; if (settingsPanel.hidden) closeCoatPanel(); });
window.catAPI.onOpenSettings(() => { settingsPanel.hidden = false; });
cornerSelect.value = saved.corner || 'bottom-left';
cornerSelect.addEventListener('change', () => { window.catAPI.setCorner(cornerSelect.value); persist(); });

refreshCoatLabel();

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