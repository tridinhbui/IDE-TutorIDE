const { contextBridge, ipcRenderer } = require('electron');
const { pathToFileURL } = require('url');

contextBridge.exposeInMainWorld('electronAPI', {
  // ---- App path (needed for Monaco worker URLs) ----------------------------
  appUrl: pathToFileURL(__dirname).href,

  // ---- File system ---------------------------------------------------------
  readDir: (dirPath) => ipcRenderer.invoke('fs:readDir', dirPath),
  readFile: (filePath) => ipcRenderer.invoke('fs:readFile', filePath),
  writeFile: (filePath, content) =>
    ipcRenderer.invoke('fs:writeFile', { filePath, content }),

  // ---- Dialogs -------------------------------------------------------------
  openFolder: () => ipcRenderer.invoke('dialog:openFolder'),

  // ---- Terminal ------------------------------------------------------------
  createTerminal: (cwd) => ipcRenderer.invoke('terminal:create', { cwd }),
  writeTerminal: (data) => ipcRenderer.send('terminal:input', data),
  resizeTerminal: (cols, rows) =>
    ipcRenderer.send('terminal:resize', { cols, rows }),

  // ---- Event subscriptions (each returns a cleanup fn) --------------------
  onFileOpened: (cb) => {
    const h = (_, d) => cb(d);
    ipcRenderer.on('file:opened', h);
    return () => ipcRenderer.removeListener('file:opened', h);
  },
  onFolderOpened: (cb) => {
    const h = (_, d) => cb(d);
    ipcRenderer.on('folder:opened', h);
    return () => ipcRenderer.removeListener('folder:opened', h);
  },
  onSaveRequested: (cb) => {
    const h = () => cb();
    ipcRenderer.on('file:save', h);
    return () => ipcRenderer.removeListener('file:save', h);
  },
  onTerminalData: (cb) => {
    const h = (_, d) => cb(d);
    ipcRenderer.on('terminal:data', h);
    return () => ipcRenderer.removeListener('terminal:data', h);
  },
  onTerminalExit: (cb) => {
    const h = () => cb();
    ipcRenderer.on('terminal:exit', h);
    return () => ipcRenderer.removeListener('terminal:exit', h);
  },
  onTerminalToggle: (cb) => {
    const h = () => cb();
    ipcRenderer.on('terminal:toggle', h);
    return () => ipcRenderer.removeListener('terminal:toggle', h);
  },
  onSidebarToggle: (cb) => {
    const h = () => cb();
    ipcRenderer.on('sidebar:toggle', h);
    return () => ipcRenderer.removeListener('sidebar:toggle', h);
  },

  // ---- Extensions ----------------------------------------------------------
  listExtensions: () => ipcRenderer.invoke('extensions:list'),

  // ---- Run code -------------------------------------------------------------
  runCode: (code, language) => ipcRenderer.invoke('code:run', { code, language }),

  // ---- Settings -------------------------------------------------------------
  onSettingsOpen: (cb) => {
    const h = () => cb();
    ipcRenderer.on('settings:open', h);
    return () => ipcRenderer.removeListener('settings:open', h);
  },

  // ---- Command Palette toggle events ---------------------------------------
  onDocPanelToggle: (cb) => {
    const h = () => cb();
    ipcRenderer.on('doc:toggle', h);
    return () => ipcRenderer.removeListener('doc:toggle', h);
  },
  onCommandPalette: (cb) => {
    const h = () => cb();
    ipcRenderer.on('commandPalette:toggle', h);
    return () => ipcRenderer.removeListener('commandPalette:toggle', h);
  },
});
