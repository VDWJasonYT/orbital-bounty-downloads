const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const APP_URL = 'https://orbitalbounty.com';
const INTERNAL_HOSTS = new Set(['orbitalbounty.com', 'www.orbitalbounty.com']);

// Schemes that are safe to hand to the operating system (browser, mail client, wallet apps).
const EXTERNAL_SCHEMES = new Set([
  'https:', 'http:', 'mailto:',
  'metamask:', 'trust:', 'cbwallet:', 'phantom:', 'okx:', 'okex:', 'rainbow:',
  'bnc:', 'wc:', 'ethereum:',
]);

function parse(url) {
  try { return new URL(url); } catch { return null; }
}

function isInternal(url) {
  const u = parse(url);
  if (!u) return false;
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
  return INTERNAL_HOSTS.has(u.hostname.toLowerCase());
}

function openExternal(url) {
  const u = parse(url);
  if (!u || !EXTERNAL_SCHEMES.has(u.protocol)) return;
  shell.openExternal(url).catch(() => {});
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    minHeight: 600,
    backgroundColor: '#060b16',
    title: 'Orbital Bounty',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      nodeIntegrationInSubFrames: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false,
    },
  });

  win.setMenuBarVisibility(false);
  win.once('ready-to-show', () => win.show());

  // Keep the window title fixed.
  win.on('page-title-updated', (e) => { e.preventDefault(); win.setTitle('Orbital Bounty'); });

  // Links that try to open a new window: keep orbitalbounty.com inside the app, send everything else to the system browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) {
      win.loadURL(url);
    } else {
      openExternal(url);
    }
    return { action: 'deny' };
  });

  // Top-level navigation away from orbitalbounty.com goes to the system browser / wallet app.
  const guardNavigation = (event, url) => {
    if (url === 'about:blank') return;
    if (!isInternal(url)) {
      event.preventDefault();
      openExternal(url);
    }
  };
  win.webContents.on('will-navigate', guardNavigation);
  win.webContents.on('will-redirect', guardNavigation);

  // Never attach a <webview> or grant device permissions.
  win.webContents.on('will-attach-webview', (event) => event.preventDefault());
  win.webContents.session.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));

  win.loadURL(APP_URL);
}

// Only one instance.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  app.whenReady().then(() => {
    if (process.platform === 'darwin') {
      Menu.setApplicationMenu(Menu.buildFromTemplate([
        { role: 'appMenu' },
        { role: 'editMenu' },
        { role: 'viewMenu' },
        { role: 'windowMenu' },
      ]));
    } else {
      Menu.setApplicationMenu(null);
    }
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('web-contents-created', (_event, contents) => {
    contents.setWindowOpenHandler(({ url }) => { openExternal(url); return { action: 'deny' }; });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
