const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("pandaTextMenu", {
  onEditAction(listener) {
    ipcRenderer.on("pandatext:edit-action", (_event, action) => listener(action));
  },
});
