const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('daybreakFS', {
  pickFolder: () => ipcRenderer.invoke('fs:pick-folder'),
  save: (dir, filename, bytes) => ipcRenderer.invoke('fs:save', dir, filename, bytes)
});
