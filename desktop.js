const stage = document.getElementById('stage');
const cat = window.createCat(stage, { coat: 'tuxedo', sleepMinutes: 2 });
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
coatSelect.value = 'tuxedo';
coatSelect.addEventListener('change', () => cat.setOptions({ coat: coatSelect.value }));

const pressed = new Set();
function toCode(name) {
  if (!name) return null;
  if (/^[A-Z]$/.test(name)) return 'Key' + name;
  if (/^[0-9]$/.test(name)) return 'Digit' + name;
  if (name === 'Space') return 'Space';
  if (name === 'Enter') return 'Enter';
  if (name.startsWith('Arrow')) return name;
  return name;
}

window.catAPI.onInput((data) => {
  const code = toCode(data.key);
  if (!code) return;
  if (data.type === 'mousemove') {
    cat.mouseMoved();
    cat.lookAt(data.x * 28, -data.y * 28);
    return;
  }
  if (data.type === 'keydown') pressed.add(code);
  else pressed.delete(code);
  cat.setInput(pressed, new Set());
});