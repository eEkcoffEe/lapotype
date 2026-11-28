const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');
const { uIOhook, UiohookKey } = require('uiohook-napi');
const keyNameByCode = Object.fromEntries(Object.entries(UiohookKey).map(([k,v])=>[v,k]));

const COATS = [
  ['tuxedo', 'Tuxedo'],
  ['black-green', 'Black · green eyes'],
  ['black-blue', 'Black · blue eyes'],
  ['black-gold', 'Black · gold eyes'],
  ['orange', 'Orange tabby'],
  ['tabby', 'Brown tabby'],
  ['calico', 'Calico'],
  ['white', 'White'],
  ['blue', 'Blue-gray'],
  ['gray-white', 'Gray & white'],
  ['orange-white', 'Orange & white'],
  ['tortie', 'Tortoiseshell'],
  ['cream', 'Cream'],
  ['custom', 'Custom'],
  ['silver', 'Silver'],
  ['siamese', 'Siamese']
];
const CORNERS = [
  ['bottom-left', 'Bottom-left'],
  ['bottom-right', 'Bottom-right'],
  ['top-left', 'Top-left'],
  ['top-right', 'Top-right']
];
const EYES = [
  ['', 'По окрасу'],
  ['#74b9ec', 'Голубой'],
  ['#2ecc71', 'Зелёный'],
  ['#f5f5f5', 'Белый']
];

const settingsPath = () => path.join(app.getPath('userData'), 'settings.json');
function loadSettings() {
  try { return JSON.parse(fs.readFileSync(settingsPath(), 'utf8')); } catch { return {}; }
}
function saveSettings() {
  try { fs.writeFileSync(settingsPath(), JSON.stringify(settings)); } catch {}
}
const settings = Object.assign({ coat: 'orange-white', corner: 'bottom-left', eyeColor: '' }, loadSettings());

let win = null;
let tray = null;

function applyCorner(corner) {
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;
  const w = win.getBounds().width;
  const h = win.getBounds().height;
  const margin = 20;
  const positions = {
    'bottom-left': { x: margin, y: height - h - margin },
    'bottom-right': { x: width - w - margin, y: height - h - margin },
    'top-left': { x: margin, y: margin },
    'top-right': { x: width - w - margin, y: margin }
  };
  const pos = positions[corner] || positions['bottom-left'];
  win.setBounds({ ...pos, width: w, height: h });
}

function buildMenu() {
  const coatItems = COATS.map(([id, label]) => ({
    label, type: 'radio', checked: settings.coat === id,
    click: () => { settings.coat = id; saveSettings(); win.webContents.send('apply-settings', { coat: id }); buildMenu(); }
  }));
  const cornerItems = CORNERS.map(([id, label]) => ({
    label, type: 'radio', checked: settings.corner === id,
    click: () => { settings.corner = id; saveSettings(); applyCorner(id); buildMenu(); }
  }));
  const eyeItems = EYES.map(([id, label]) => ({
    label, type: 'radio', checked: settings.eyeColor === id,
    click: () => { settings.eyeColor = id; saveSettings(); win.webContents.send('apply-settings', { eyeColor: id }); buildMenu(); }
  }));
  const menu = Menu.buildFromTemplate([
    { label: 'Показать кота', click: () => { win.show(); win.focus(); } },
    { label: 'Окрас кота', submenu: coatItems },
    { label: 'Цвет глаз', submenu: eyeItems },
    { label: 'Положение', submenu: cornerItems },
    { type: 'separator' },
    { label: 'Выход', click: () => { uIOhook.stop(); app.quit(); } }
  ]);
  tray.setContextMenu(menu);
}

function createTray() {
  const icon = nativeImage.createFromPath(path.join(__dirname, 'assets', 'tray.png'));
  tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon);
  tray.setToolTip('lapotype');
  buildMenu();
  tray.on('click', () => tray.popUpContextMenu());
}

function createWindow() {
  const display = screen.getPrimaryDisplay();
  const { height } = display.workAreaSize;
  win = new BrowserWindow({
    width: 360,
    height: 250,
    x: 20,
    y: height - 270,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
  win.setIgnoreMouseEvents(true, { forward: true });
  win.webContents.on('did-finish-load', () => {
    win.webContents.send('apply-settings', { coat: settings.coat, eyeColor: settings.eyeColor });
  });

  ipcMain.on('set-interactive', (_, v) => win.setIgnoreMouseEvents(!v, { forward: true }));

  ipcMain.on('close', () => win.close());
  ipcMain.on('set-coat', (_, coat) => {
    settings.coat = coat; saveSettings(); buildMenu();
    win.webContents.send('apply-settings', { coat, eyeColor: settings.eyeColor });
  });
  ipcMain.on('set-eye', (_, eyeColor) => {
    settings.eyeColor = eyeColor; saveSettings(); buildMenu();
    win.webContents.send('apply-settings', { eyeColor });
  });
  ipcMain.on('set-corner', (_, corner) => {
    settings.corner = corner; saveSettings(); applyCorner(corner); buildMenu();
  });

  uIOhook.on('keydown', (e) => win.webContents.send('input', { type: 'keydown', key: keyNameByCode[e.keycode] || null }));
  uIOhook.on('keyup', (e) => win.webContents.send('input', { type: 'keyup', key: keyNameByCode[e.keycode] || null }));
  const work = display.workArea;
  uIOhook.on('mousemove', (e) => {
    const b = win.getBounds();
    const cx = b.x + b.width / 2;
    const cy = b.y + b.height / 2;
    const nx = (e.x - cx) / (work.width / 2);
    const ny = (e.y - cy) / (work.height / 2);
    win.webContents.send('input', { type: 'mousemove', x: nx, y: ny, sx: e.x, sy: e.y });
  });
  uIOhook.start();

  applyCorner(settings.corner);
  return win;
}

app.whenReady().then(() => { createWindow(); createTray(); });
app.on('window-all-closed', () => { uIOhook.stop(); app.quit(); });