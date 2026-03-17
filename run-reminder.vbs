' Run Shutdown Reminder without showing CMD window.
' Use this in Task Scheduler instead of run-reminder.bat.
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
batPath = scriptDir & "\run-reminder.bat"
CreateObject("WScript.Shell").Run """" & batPath & """", 0, False
