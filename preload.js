const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('catAPI', {
  onInput: (cb) => ipcRenderer.on('input', (_, data) => cb(data)),
  onApplySettings: (cb) => ipcRenderer.on('apply-settings', (_, s) => cb(s)),
  setCoat: (coat) => ipcRenderer.send('set-coat', coat),
  setCorner: (corner) => ipcRenderer.send('set-corner', corner),
  setInteractive: (v) => ipcRenderer.send('set-interactive', v),
  close: () => ipcRenderer.send('close')
});