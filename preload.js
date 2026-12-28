const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('daybreakFS', {
  pickFolder: () => ipcRenderer.invoke('fs:pick-folder'),
  save: (dir, filename, bytes) => ipcRenderer.invoke('fs:save', dir, filename, bytes),
  readAsset: (rel) => ipcRenderer.invoke('hm:read', rel).then(b => { if (!b) throw new Error('missing ' + rel); return b; })
});
