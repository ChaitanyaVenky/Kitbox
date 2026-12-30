const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('kitboxDesktop', {
  platform: process.platform,
  isDesktop: true,
});
