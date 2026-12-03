const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('buddyDesktop', {
  minimize: () => ipcRenderer.send('window:minimize'),
  close: () => ipcRenderer.send('window:close'),
  setAlwaysOnTop: (enabled) => ipcRenderer.send('window:toggle-top', enabled)
});
