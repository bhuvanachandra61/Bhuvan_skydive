const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("Bhuvan:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("Bhuvan:action", op, data),
  watch: (fn) => ipcRenderer.on("Bhuvan:event", (_, data) => fn(data)),
});
