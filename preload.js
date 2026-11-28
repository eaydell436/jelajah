const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('jelajah', {
  onOpenUrl: (cb) => ipcRenderer.on('open-url', (_e, url) => cb(url)),
});
