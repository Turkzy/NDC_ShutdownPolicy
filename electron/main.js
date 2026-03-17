import { app, BrowserWindow, ipcMain, screen, powerSaveBlocker } from 'electron';
import path from 'path';
import { pathToFileURL, fileURLToPath } from 'url';
import { exec } from 'child_process';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Prevent Chromium from aggressively throttling timers/background work.
// This matters when the PC is locked (window isn't visible/focused).
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');

const distPath = path.join(__dirname, '../dist/index.html');
const isDev = process.env.NODE_ENV === 'development' || (!app.isPackaged && !existsSync(distPath));
let mainWindow = null;
let reminderWindow = null;

// Reminder time and "remind again" interval are set in Task Scheduler. App exits on "Remind later".

let sleepBlockerId = null;

function startPreventSleep() {
  if (sleepBlockerId != null && powerSaveBlocker.isStarted(sleepBlockerId)) return;
  // Keep the machine awake while the reminder countdown is active.
  // 'prevent-display-sleep' is the strongest option (prevents the system from sleeping).
  sleepBlockerId = powerSaveBlocker.start('prevent-display-sleep');
}

function stopPreventSleep() {
  if (sleepBlockerId == null) return;
  try {
    if (powerSaveBlocker.isStarted(sleepBlockerId)) powerSaveBlocker.stop(sleepBlockerId);
  } finally {
    sleepBlockerId = null;
  }
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 320,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      backgroundThrottling: false,
    },
    show: false,
    frame: true,
  });
  mainWindow.once('ready-to-show', () => mainWindow.show());
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    // mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
  mainWindow.on('closed', () => { mainWindow = null; });
}

function createReminderWindow() {
  if (reminderWindow) {
    reminderWindow.focus();
    return;
  }
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.bounds;
  reminderWindow = new BrowserWindow({
    width,
    height,
    x: primaryDisplay.bounds.x,
    y: primaryDisplay.bounds.y,
    resizable: false,
    movable: false,
    frame: false,
    transparent: false,
    alwaysOnTop: true,
    fullscreenable: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      backgroundThrottling: false,
    },
  });
  if (isDev) {
    reminderWindow.loadURL('http://localhost:5173?reminder=1');
  } else {
    reminderWindow.loadURL(pathToFileURL(path.join(__dirname, '../dist/index.html')).href + '?reminder=1');
  }
  reminderWindow.on('closed', () => { reminderWindow = null; });

  // Highest "on top" level so reminder stays above all other apps (Windows: screen-saver layer)
  reminderWindow.setAlwaysOnTop(true, 'screen-saver');
  reminderWindow.on('focus', () => reminderWindow.setAlwaysOnTop(true, 'screen-saver'));

  // Schedule OS-level auto-shutdown immediately so it still fires even if the
  // renderer gets throttled while locked.
  startPreventSleep();
  scheduleAutoShutdown();
}

let autoShutdownScheduled = false;

function execShutdown(cmd) {
  exec(cmd, (err) => {
    if (err) console.error('Shutdown command failed:', err);
  });
}

function scheduleAutoShutdown() {
  const platform = process.platform;
  if (platform === 'win32') {
    if (autoShutdownScheduled) return;
    autoShutdownScheduled = true;
    execShutdown('shutdown /s /t 60');
  } else if (platform === 'darwin') {
    // No safe cross-platform "schedule and abort" here without extra privileges.
  } else {
    // Same as macOS.
  }
}

function abortAutoShutdown() {
  const platform = process.platform;
  if (platform === 'win32') {
    if (!autoShutdownScheduled) return;
    execShutdown('shutdown /a');
    autoShutdownScheduled = false;
  }
}

function shutdownNow() {
  const platform = process.platform;
  if (platform === 'win32') {
    // Make sure any scheduled shutdown is replaced by an immediate one.
    abortAutoShutdown();
    execShutdown('shutdown /s /t 0');
  } else if (platform === 'darwin') {
    execShutdown('sudo shutdown -h now');
  } else {
    execShutdown('shutdown -h now');
  }
}

// IPC handlers
ipcMain.on('shutdown-now', () => {
  if (reminderWindow) reminderWindow.close();
  stopPreventSleep();
  shutdownNow();
});

ipcMain.on('remind-later', () => {
  if (reminderWindow) reminderWindow.close();
  reminderWindow = null;
  stopPreventSleep();
  abortAutoShutdown();
  app.quit(); // Task Scheduler will run the app again at the next scheduled time
});

ipcMain.on('close-reminder', () => {
  if (reminderWindow) reminderWindow.close();
  stopPreventSleep();
  abortAutoShutdown();
});

ipcMain.handle('get-reminder-mode', () => {
  return process.argv.some(a => a.includes('reminder')) || (reminderWindow && reminderWindow.webContents.getURL().includes('reminder'));
});

const launchedAsReminder = process.argv.includes('--reminder');

app.whenReady().then(() => {
  if (launchedAsReminder) {
    createReminderWindow();
  } else {
    createMainWindow();
  }
});

app.on('window-all-closed', () => {
  stopPreventSleep();
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});
