const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 410,
    height: 780,
    minWidth: 360,
    minHeight: 620,
    frame: false,
    resizable: true,
    alwaysOnTop: true,
    show: false,
    backgroundColor: '#fff9f0',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false }
  });
  const devUrl = process.env.VITE_DEV_SERVER_URL || 'http://127.0.0.1:5173';
  if (app.isPackaged) win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  else win.loadURL(devUrl);
  win.once('ready-to-show', () => win.show());
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
ipcMain.on('window:minimize', () => win?.minimize());
ipcMain.on('window:close', () => win?.close());
ipcMain.on('window:toggle-top', (_event, enabled) => win?.setAlwaysOnTop(Boolean(enabled)));
