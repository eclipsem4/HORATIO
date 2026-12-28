const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 600, backgroundColor: '#09090a', show: false, title: 'Horatio',
    icon: path.join(__dirname, 'build', 'icon.png'), autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => win.show());
  setTimeout(() => { if (!win.isDestroyed() && !win.isVisible()) win.show(); }, 3000);
  // the Microsoft Store package opens the page with ?store=1 (it then shows only the finished modes)
  win.loadFile(path.join(__dirname, 'app', 'index.html'), process.windowsStore ? { query: { store: '1' } } : undefined);
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}

// Storage: the Library's "Choose folder" and saving exported photos into it
ipcMain.handle('fs:pick-folder', async (e) => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showOpenDialog(win, { title: 'Choose a folder for your photos', properties: ['openDirectory', 'createDirectory'] });
  if (r.canceled || !r.filePaths.length) return null;
  return { path: r.filePaths[0], name: path.basename(r.filePaths[0]) || r.filePaths[0] };
});
ipcMain.handle('fs:save', async (e, dir, filename, bytes) => {
  try {
    const safe = path.basename(String(filename || 'photo.jpg')).replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') || 'photo.jpg';
    const ext = path.extname(safe), base = safe.slice(0, safe.length - ext.length);
    let out = path.join(dir, safe), n = 1;
    while (fs.existsSync(out)) { n++; out = path.join(dir, base + ' (' + n + ')' + ext); }
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(out, Buffer.from(bytes));
    return { ok: true, path: out };
  } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
});

// the cut-out engine files (app/hm) are read here, so the page never needs file:// fetch rights
ipcMain.handle('hm:read', async (e, rel) => {
  try {
    const name = path.basename(String(rel || ''));
    if (!/^[\w.\-]+$/.test(name)) return null;
    return new Uint8Array(fs.readFileSync(path.join(__dirname, 'app', 'hm', name)));
  } catch (err) { return null; }
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
