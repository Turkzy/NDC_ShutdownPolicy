const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  shutdownNow: () => ipcRenderer.send('shutdown-now'),
  remindLater: () => ipcRenderer.send('remind-later'),
  closeReminder: () => ipcRenderer.send('close-reminder'),
  isReminderWindow: () => {
    try {
      return new URL(window.location.href).searchParams.get('reminder') === '1';
    } catch {
      return false;
    }
  },
});
