const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('troveDesktop', {
  platform: process.platform,
  isDesktop: true,
});
