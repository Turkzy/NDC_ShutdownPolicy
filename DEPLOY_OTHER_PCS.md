# Deploy Shutdown Reminder on Other Computers

Follow these steps to install the app on each target PC.

---

## On your development machine (once)

1. **Build the app**
   ```bash
   cd C:\Users\USER\Desktop\ASP
   npm install
   npm run build
   ```

2. **Choose how to deploy**
   - **Option A:** Copy the whole project folder to each PC (simplest).
   - **Option B:** Build a portable .exe and copy that (single file, no Node on target PC).

---

## Option A: Copy project folder to each PC

### 1. Copy these to the target PC

Copy the **entire project folder** (e.g. to `C:\Program Files\ShutdownReminder\` or `C:\ShutdownReminder\`) so it includes:

- `dist/` (required – from `npm run build`)
- `electron/`
- `node_modules/`
- `package.json`
- `run-reminder.bat`
- `run-reminder.vbs` (optional – use if you want no CMD window)

**Do not** copy only `dist/` and `electron/` – `node_modules/` is needed (it contains the Electron runtime).

### 2. On the target PC – Task Scheduler

1. **Win + R** → type **`taskschd.msc`** → **Enter**.
2. **Create Basic Task** → Name: **Shutdown Reminder** → **Next**.
3. **Trigger:** **Daily** → set time (e.g. 5:00 PM) → **Next**.
4. **Action:** **Start a program** → **Next**.
5. **Program details** (use the path where you copied the folder, e.g. `C:\Program Files\ShutdownReminder`):

   **Using VBScript (no CMD window):**

   | Field | Value |
   |-------|--------|
   | Program/script | `C:\Windows\System32\wscript.exe` |
   | Add arguments | `"C:\Program Files\ShutdownReminder\run-reminder.vbs"` |
   | Start in | `C:\Program Files\ShutdownReminder` |

   **Or using the batch file:**

   | Field | Value |
   |-------|--------|
   | Program/script | `C:\Program Files\ShutdownReminder\run-reminder.bat` |
   | Add arguments | *(leave empty)* |
   | Start in | `C:\Program Files\ShutdownReminder` |

6. **Finish**. Right‑click the task → **Run** to test.

### 3. Repeat for each PC

Use the **same folder path** on every PC (e.g. `C:\Program Files\ShutdownReminder`) so the same steps and scripts work everywhere. If you use a different path on a PC, change the Task Scheduler paths to match.

---

## Option B: Portable .exe (one file per PC)

### 1. On your dev machine – build the exe

```bash
cd C:\Users\USER\Desktop\ASP
npm install
npm run build:app
```

After it finishes, open the **`release/`** folder. You’ll see a file like **`Shutdown Reminder 1.0.0.exe`** (portable).

### 2. Copy to each target PC

- Copy the whole **`release/`** folder, or at least the **`.exe`** file, to the same path on every PC (e.g. `C:\Program Files\ShutdownReminder\`).
- No Node.js and no project folder are required on the target PCs.

### 3. On each target PC – Task Scheduler

1. **Win + R** → **`taskschd.msc`** → **Enter**.
2. **Create Basic Task** → Name: **Shutdown Reminder** → **Next**.
3. **Trigger:** **Daily** → set time → **Next**.
4. **Action:** **Start a program** → **Next**.
5. **Program details** (adjust path if different):

   | Field | Value |
   |-------|--------|
   | Program/script | `C:\Program Files\ShutdownReminder\Shutdown Reminder 1.0.0.exe` |
   | Add arguments | `--reminder` |
   | Start in | `C:\Program Files\ShutdownReminder` |

6. **Finish**. Right‑click the task → **Run** to test.

---

## Quick checklist per PC

| Step | Action |
|------|--------|
| 1 | Copy app (folder or `release/` exe) to the same path on the PC (e.g. `C:\Program Files\ShutdownReminder`). |
| 2 | Open Task Scheduler → Create Basic Task. |
| 3 | Set trigger: Daily at desired time (e.g. 5:00 PM). |
| 4 | Set action: Start a program → use path to `run-reminder.vbs`, `run-reminder.bat`, or the portable `.exe` as above. |
| 5 | Set “Start in” to the app folder. |
| 6 | Test with “Run” on the task. |

---

## “Remind again” (multiple times per day)

“Remind me later” closes the app. To remind again later, Task Scheduler must run the app again. You can:

- Add **multiple triggers** (e.g. 5:00 PM, 5:15 PM, 5:30 PM), or  
- Use **one trigger** with **“Repeat task every: 15 minutes”** for a set duration.

Configure this in the task’s **Triggers** tab → **Edit** → **Repeat task every** / add more triggers.
