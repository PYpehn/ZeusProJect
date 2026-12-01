const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({ width: 1100, height: 700, minWidth: 820, minHeight: 560, backgroundColor: '#17181b', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.loadFile(path.join(__dirname, 'build', 'renderer', 'index.html'));
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', e => e.preventDefault());
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
