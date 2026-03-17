# Task Scheduler – Step-by-step (Shutdown Reminder)

Use these steps so the reminder runs at your chosen time (e.g. 9:55 AM).  
**Do this after you have run `npm run build` once.**

---

## 1. Build the app (once)

In a terminal, in the project folder:

```bash
cd C:\Users\USER\Desktop\ASP
npm run build
```

---

## 2. Open Task Scheduler

- Press **Win + R**, type **`taskschd.msc`**, press **Enter**.

---

## 3. Create the task

- Right side → **Create Basic Task**.
- **Name:** `Shutdown Reminder` (or any name).
- **Description:** optional.
- Click **Next**.

---

## 4. Trigger

- **When do you want the task to start?** → **Daily** → **Next**.
- Set **Time** (e.g. **9:55:00 AM**).
- **Recur every:** 1 day.
- **Next**.

---

## 5. Action – use VBScript (recommended, no CMD window)

- **What action do you want the task to perform?** → **Start a program** → **Next**.

Fill in **exactly**:

| Field | Value |
|--------|--------|
| **Program/script** | `C:\Windows\System32\wscript.exe` |
| **Add arguments (optional)** | `"C:\Users\USER\Desktop\ASP\run-reminder.vbs"` |
| **Start in (optional)** | `C:\Users\USER\Desktop\ASP` |

- The VBScript runs the batch file in a hidden window, so no CMD appears. The app stays running for "Remind me later" to work.
- Replace the path if your project is in a different folder.

Click **Next** → **Finish**.

### Alternative: batch file (shows CMD window)

If you prefer to use the batch file directly (a CMD window will be visible; closing it kills the app and "Remind me later" won't work):

| Field | Value |
|--------|--------|
| **Program/script** | `C:\Users\USER\Desktop\ASP\run-reminder.bat` |
| **Add arguments (optional)** | *(leave empty)* |
| **Start in (optional)** | `C:\Users\USER\Desktop\ASP` |

---

## 6. Test the task

- In Task Scheduler, find **Shutdown Reminder**.
- Right-click → **Run**.
- The full-screen reminder window should open (with 60s countdown). If you see an error or a white window, see **Troubleshooting** below.

---

## Alternative: run Electron.exe directly (no batch file)

If you prefer not to use the batch file:

| Field | Value |
|--------|--------|
| **Program/script** | `C:\Users\USER\Desktop\ASP\node_modules\electron\dist\electron.exe` |
| **Add arguments (optional)** | `C:\Users\USER\Desktop\ASP --reminder` |
| **Start in (optional)** | `C:\Users\USER\Desktop\ASP` |

Important:
- In **Add arguments**, type the path and `--reminder` with a single space between them.
- Do **not** put quotes around the path (e.g. no `"C:\Users\...\ASP"`). That can cause the “Unable to find Electron app at ... --reminder” error.

---

## Troubleshooting

| Problem | What to do |
|--------|------------|
| **“Error launching app” / “Unable to find Electron app at ... --reminder”** | You are probably passing a quoted path and `--reminder` as one string. Use the batch file method (section 5) and leave **Add arguments** empty. Or use the Alternative with **no quotes** in Add arguments. |
| **White/blank window** | Run `npm run build` in the project folder, then run the task again. |
| **Nothing happens when the task runs** | In the task **Properties** → **General**, ensure **Run only when user is logged on** is selected so the reminder window can show. |
| **Wrong folder on another PC** | Replace `C:\Users\USER\Desktop\ASP` with that PC’s folder (e.g. `C:\Program Files\ShutdownReminder`) in Program/script and Start in. |

---

## Summary (VBScript method – no CMD window)

1. `npm run build` once.
2. Task Scheduler → Create Basic Task → Daily at your time.
3. Action: Start a program  
   - **Program/script:** `C:\Windows\System32\wscript.exe`  
   - **Add arguments:** `"C:\Users\USER\Desktop\ASP\run-reminder.vbs"` (use your real path)  
   - **Start in:** project folder.
4. Test with **Run**.
