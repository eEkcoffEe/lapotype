const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage } = require('electron');
const path = require('path');
const { uIOhook, UiohookKey } = require('uiohook-napi');
const keyNameByCode = Object.fromEntries(Object.entries(UiohookKey).map(([k,v])=>[v,k]));

function createWindow() {
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;
  const win = new BrowserWindow({
    width: 420,
    height: 420,
    x: 20,
    y: height - 440,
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

  ipcMain.on('close', () => win.close());
  ipcMain.on('set-corner', (_, corner) => {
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
    win.webContents.send('input', { type: 'mousemove', x: nx, y: ny });
  });
  uIOhook.start();

  return win;
}

let tray = null;
function createTray(win) {
  const icon = nativeImage.createFromPath(path.join(__dirname, 'assets', 'tray.png'));
  tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon);
  tray.setToolTip('lapotype');
  const menu = Menu.buildFromTemplate([
    { label: 'Показать кота', click: () => { win.show(); win.focus(); } },
    { label: 'Настройки', click: () => win.webContents.send('open-settings') },
    { type: 'separator' },
    { label: 'Выход', click: () => { uIOhook.stop(); app.quit(); } }
  ]);
  tray.setContextMenu(menu);
  tray.on('click', () => { win.isVisible() ? win.focus() : win.show(); });
}

app.whenReady().then(() => { const win = createWindow(); createTray(win); });
app.on('window-all-closed', () => { uIOhook.stop(); app.quit(); });