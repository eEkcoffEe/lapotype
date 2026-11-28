const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('catAPI', {
  onInput: (cb) => ipcRenderer.on('input', (_, data) => cb(data)),
  onOpenSettings: (cb) => ipcRenderer.on('open-settings', () => cb()),
  close: () => ipcRenderer.send('close'),
  setCorner: (corner) => ipcRenderer.send('set-corner', corner)
});