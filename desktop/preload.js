const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('atharDesktop', {
  platform: process.platform, version: '2.87.0',
  packs: { status: r => ipcRenderer.invoke('packs:status', r), download: id => ipcRenderer.invoke('packs:download', id), cancel: id => ipcRenderer.invoke('packs:cancel', id), remove: id => ipcRenderer.invoke('packs:remove', id), onEvent: cb => ipcRenderer.on('packs:event', (_e, ev) => cb(ev)) },
  setAlerts: (list, adhan) => ipcRenderer.invoke('alerts:set', list, adhan),
  speech: {
    start: lang => ipcRenderer.invoke('speech:start', lang),
    stop: () => ipcRenderer.invoke('speech:stop'),
    onEvent: cb => { ipcRenderer.on('speech:event', (_e, ev) => cb(ev)); }
  }
});
