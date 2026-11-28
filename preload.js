const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('catAPI', {
  onInput: (cb) => ipcRenderer.on('input', (_, data) => cb(data)),
  close: () => ipcRenderer.send('close'),
  setCorner: (corner) => ipcRenderer.send('set-corner', corner)
});