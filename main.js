const { app, BrowserWindow, Menu, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const http = require('http');

let mainWindow;
let ptyProcess = null;
let localServer = null;

// ---- Dev mode detection ----------------------------------------------------
const IS_DEV = !app.isPackaged && !fs.existsSync(path.join(__dirname, 'dist', 'index.html'));

// ---- Local HTTP server (production) ----------------------------------------
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf':  'font/ttf',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.ico':  'image/x-icon',
  '.map':  'application/json',
};

function startLocalServer() {
  return new Promise((resolve) => {
    const serveRoot = path.join(__dirname, 'dist');
    localServer = http.createServer((req, res) => {
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      } catch {
        res.writeHead(400);
        res.end('Bad request');
        return;
      }
      if (pathname === '/') pathname = '/index.html';

      const filePath = path.join(serveRoot, pathname);

      if (!filePath.startsWith(serveRoot)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      try {
        const data = fs.readFileSync(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    localServer.listen(0, '127.0.0.1', () => {
      resolve(localServer.address().port);
    });
  });
}

// ---- Window ----------------------------------------------------------------

function createWindow(port) {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#ffffff',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (IS_DEV) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadURL(`http://127.0.0.1:${port}/index.html`);
  }
  buildMenu();
}

// ---- Menu ------------------------------------------------------------------

function buildMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Open File…',
          accelerator: 'CmdOrCtrl+O',
          click: async () => {
            const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
              properties: ['openFile'],
              filters: [
                {
                  name: 'Code Files',
                  extensions: ['js', 'ts', 'jsx', 'tsx', 'py', 'html', 'css',
                    'json', 'md', 'sh', 'yaml', 'yml', 'xml', 'txt', 'rs',
                    'go', 'java', 'c', 'cpp', 'h', 'cs', 'php', 'rb'],
                },
                { name: 'All Files', extensions: ['*'] },
              ],
            });
            if (!canceled && filePaths.length > 0) {
              const filePath = filePaths[0];
              const content = fs.readFileSync(filePath, 'utf-8');
              mainWindow.webContents.send('file:opened', {
                path: filePath,
                name: path.basename(filePath),
                content,
              });
            }
          },
        },
        {
          label: 'Open Folder…',
          accelerator: 'CmdOrCtrl+Shift+O',
          click: async () => {
            const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
              properties: ['openDirectory'],
            });
            if (!canceled && filePaths.length > 0) {
              mainWindow.webContents.send('folder:opened', filePaths[0]);
            }
          },
        },
        { type: 'separator' },
        {
          label: 'Save',
          accelerator: 'CmdOrCtrl+S',
          click: () => mainWindow.webContents.send('file:save'),
        },
        { type: 'separator' },
        { role: 'quit', label: 'Exit' },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        { type: 'separator' },
        {
          label: 'Toggle Terminal',
          accelerator: 'CmdOrCtrl+`',
          click: () => mainWindow.webContents.send('terminal:toggle'),
        },
        {
          label: 'Toggle Sidebar',
          accelerator: 'CmdOrCtrl+B',
          click: () => mainWindow.webContents.send('sidebar:toggle'),
        },
        {
          label: 'Toggle Document Panel',
          accelerator: 'CmdOrCtrl+Shift+A',
          click: () => mainWindow.webContents.send('doc:toggle'),
        },
        { type: 'separator' },
        {
          label: 'Command Palette…',
          accelerator: 'CmdOrCtrl+K',
          click: () => mainWindow.webContents.send('commandPalette:toggle'),
        },
      ],
    },
    {
      label: 'Settings',
      submenu: [
        {
          label: 'Preferences…',
          accelerator: 'CmdOrCtrl+,',
          click: () => mainWindow.webContents.send('settings:open'),
        },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About New IDE',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About New IDE',
              message: 'New IDE v1.0.0',
              detail: 'A desktop IDE built with Electron, Monaco Editor, and xterm.js.',
            });
          },
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// ---- File System IPC -------------------------------------------------------

ipcMain.handle('fs:readDir', async (_e, dirPath) => {
  const entries = fs.readdirSync(dirPath);
  return entries
    .map(name => {
      const fullPath = path.join(dirPath, name);
      try {
        const stat = fs.statSync(fullPath);
        return { name, path: fullPath, isDirectory: stat.isDirectory() };
      } catch {
        return null;
      }
    })
    .filter(Boolean);
});

ipcMain.handle('fs:readFile', async (_e, filePath) => {
  return fs.readFileSync(filePath, 'utf-8');
});

ipcMain.handle('fs:writeFile', async (_e, { filePath, content }) => {
  fs.writeFileSync(filePath, content, 'utf-8');
  return { success: true };
});

ipcMain.handle('dialog:openFolder', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory'],
  });
  return canceled ? null : filePaths[0];
});

// ---- Terminal IPC ----------------------------------------------------------

ipcMain.handle('terminal:create', async (_e, { cwd }) => {
  const resolvedCwd = cwd && fs.existsSync(cwd) ? cwd : os.homedir();
  const send = (data) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('terminal:data', data);
    }
  };
  const sendExit = () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('terminal:exit');
    }
  };

  const { spawn } = require('child_process');
  const shell = process.platform === 'win32'
    ? (process.env.ComSpec || 'cmd.exe')
    : (process.env.SHELL || '/bin/bash');
  const args = process.platform === 'win32' ? [] : ['-i'];

  if (ptyProcess) { try { ptyProcess.kill(); } catch {} }

  ptyProcess = spawn(shell, args, {
    cwd: resolvedCwd,
    env: { ...process.env, TERM: 'xterm-color', COLORTERM: 'truecolor' },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  ptyProcess.stdout.on('data', d => send(d.toString()));
  ptyProcess.stderr.on('data', d => send(d.toString()));
  ptyProcess.on('exit', sendExit);
  return { pid: ptyProcess.pid, mode: 'fallback' };
});

ipcMain.on('terminal:input', (_e, data) => {
  ptyProcess?.stdin?.write(data);
});

ipcMain.on('terminal:resize', (_e, _size) => {
  // resize not supported without node-pty
});

// ---- Extensions IPC --------------------------------------------------------

ipcMain.handle('extensions:list', async () => {
  const extDir = path.join(__dirname, 'extensions');
  if (!fs.existsSync(extDir)) return [];
  return fs.readdirSync(extDir)
    .filter(name => {
      const p = path.join(extDir, name);
      return fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, 'index.js'));
    })
    .map(name => ({ name, path: path.join(extDir, name, 'index.js') }));
});

// ---- Run code IPC ----------------------------------------------------------

const { exec } = require('child_process');

const LANG_CONFIG = {
  python: {
    ext: '.py',
    run: (file) => {
      const cmd = process.platform === 'win32' ? 'python' : 'python3';
      return `${cmd} "${file}"`;
    },
  },
  javascript: {
    ext: '.js',
    run: (file) => `node "${file}"`,
  },
  c: {
    ext: '.c',
    run: (file) => {
      const out = file.replace('.c', '');
      return `gcc "${file}" -o "${out}" && "${out}"`;
    },
  },
  cpp: {
    ext: '.cpp',
    run: (file) => {
      const out = file.replace('.cpp', '');
      return `g++ "${file}" -o "${out}" -std=c++17 && "${out}"`;
    },
  },
};

ipcMain.handle('code:run', async (_e, { code, language }) => {
  const lang = LANG_CONFIG[language] || LANG_CONFIG.python;
  return new Promise((resolve) => {
    const tmpDir = os.tmpdir();
    const tmpFile = path.join(tmpDir, `ide-run-${Date.now()}${lang.ext}`);
    try {
      fs.writeFileSync(tmpFile, code, 'utf-8');
      const cmd = lang.run(tmpFile);
      exec(cmd, { timeout: 10000 }, (err, stdout, stderr) => {
        try { fs.unlinkSync(tmpFile); } catch {}
        try { fs.unlinkSync(tmpFile.replace(lang.ext, '')); } catch {}
        if (err) {
          resolve({ output: (stdout || '') + (stderr || '') + (err.message || ''), error: true });
        } else {
          resolve({ output: (stdout || '') + (stderr || ''), error: false });
        }
      });
    } catch (e) {
      resolve({ output: e.message, error: true });
    }
  });
});

// ---- App lifecycle ---------------------------------------------------------

app.whenReady().then(async () => {
  let port = 0;
  if (!IS_DEV) {
    port = await startLocalServer();
  }
  createWindow(port);
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow(port);
  });
});

app.on('window-all-closed', () => {
  if (ptyProcess) { try { ptyProcess.kill(); } catch {} }
  if (localServer) { localServer.close(); }
  if (process.platform !== 'darwin') app.quit();
});
