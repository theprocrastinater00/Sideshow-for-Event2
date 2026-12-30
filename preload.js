const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('posterAPI', {
  pickImages: () => ipcRenderer.invoke('pick-images')
});
