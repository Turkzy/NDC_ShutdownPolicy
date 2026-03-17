# Shutdown Reminder – Setup & Deployment (IT Policy)

Use this guide to fix the **white/blank screen** when Task Scheduler runs the app, and to deploy to **many computers**.

---

## Why you see a white/blank screen

When Task Scheduler runs the app:

- The app is **not** in “dev” mode (no Vite server).
- If the **built UI** (`dist/`) is missing, or the app tried to load `http://localhost:5173`, the window stays blank.

**Fix:** Build the app once, then run it (or the launcher) so it loads from `dist/`. The code now uses the built files whenever `dist/index.html` exists.

---

## Setup from scratch (one-time on your dev machine)

### 1. Install dependencies

```bash
cd C:\Users\USER\Desktop\ASP
npm install
```

### 2. Build the app (required before Task Scheduler or launcher)

```bash
npm run build
```

This creates the `dist/` folder. **You must do this before using Task Scheduler or `run-reminder.bat`.**

### 3. Test that the built app runs

```bash
npm run start -- --reminder
```

Or double‑click **`run-reminder.bat`**. You should see the full-screen reminder, not a white screen.

---

## Task Scheduler setup (this PC)

1. **Build once** (if not done):  
   `npm run build`

2. Open **Task Scheduler** → **Create Basic Task**:
   - **Name:** e.g. `Shutdown Reminder`
   - **Trigger:** Daily at your time (e.g. 9:55 AM)
   - **Action:** Start a program

3. **Program details** (choose **one** of these).

   **Option A – Use the launcher (recommended)**  
   - **Program/script:**  
     `C:\Users\USER\Desktop\ASP\run-reminder.bat`  
   - **Start in:**  
     `C:\Users\USER\Desktop\ASP`  
   - Leave “Add arguments” empty.

   **Option B – Call Electron directly**  
   - **Program/script:**  
     `C:\Users\USER\Desktop\ASP\node_modules\electron\dist\electron.exe`  
   - **Add arguments:**  
     `C:\Users\USER\Desktop\ASP --reminder`  
   - **Start in:**  
     `C:\Users\USER\Desktop\ASP`

4. Finish the wizard. Right‑click the task → **Run** to test.

---

## Deploy to many computers (IT policy)

You have two ways to roll this out to many PCs.

### Method 1: Copy project folder (no installer)

Good when Node.js is allowed and you can copy a folder (e.g. network share or policy).

1. **On your dev machine (once):**
   ```bash
   cd C:\Users\USER\Desktop\ASP
   npm install
   npm run build
   ```

2. **Copy the whole folder** to each PC (e.g. `C:\Program Files\ShutdownReminder\` or a network path).  
   The folder must include:
   - `dist/` (from `npm run build`)
   - `electron/`
   - `node_modules/`
   - `package.json`
   - `run-reminder.bat`

3. **On each PC:** Create the same Task Scheduler task, but use **that PC’s path**:
   - **Program/script:**  
     `C:\Program Files\ShutdownReminder\run-reminder.bat`  
   - **Start in:**  
     `C:\Program Files\ShutdownReminder`

4. **Requirement:** Node.js is not required on each PC; the copied `node_modules\electron\dist\electron.exe` is used.

### Method 2: Portable .exe (single file per PC)

Good for “one exe per machine” and no Node on target PCs.

1. **On your dev machine (once):**
   ```bash
   npm install
   npm run build:app
   ```

2. In the project folder, open the **`release/`** folder. Use the generated **portable .exe** (e.g. `Shutdown Reminder 1.0.0.exe`).

3. **On each PC:** Copy that .exe to a fixed location (e.g. `C:\Program Files\ShutdownReminder\`).

4. **Task Scheduler on each PC:**
   - **Program/script:**  
     `C:\Program Files\ShutdownReminder\Shutdown Reminder 1.0.0.exe`  
   - **Add arguments:**  
     `--reminder`  
   - **Start in:**  
     `C:\Program Files\ShutdownReminder`

5. **Requirement:** No Node.js or project folder needed on target PCs.

---

## Checklist

| Step | What to do |
|------|------------|
| 1 | `npm install` (once per project) |
| 2 | `npm run build` (before first run or Task Scheduler) |
| 3 | Test with `run-reminder.bat` or `npm run start -- --reminder` |
| 4 | Create Task Scheduler task with correct path and time |
| 5 | For many PCs: copy folder + same task, or build portable exe and copy exe + same task |

If you follow this, Task Scheduler will show the reminder UI instead of a white/blank screen, and you can deploy the same setup to many computers for IT policy.
