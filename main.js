const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,a
    height: 800,
    minWidth: 640,
    minHeight: 420,
    title: 'Jelajah',
    backgroundColor: '#eef2f3',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile('index.html');
}

// Pautan yang cuba buka tetingkap baru (target=_blank) dibuka sebagai tab baru
app.on('web-contents-created', (_e, contents) => {
  if (contents.getType() === 'webview') {
    contents.setWindowOpenHandler(({ url }) => {
      if (win && !win.isDestroyed()) win.webContents.send('open-url', url);
      return { action: 'deny' };
    });
  }
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
