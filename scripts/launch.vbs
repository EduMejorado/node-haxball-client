' Runs scripts/launch.mjs with no console window. Target of the desktop shortcut (npm run shortcut).
Dim fso, root
Set fso = CreateObject("Scripting.FileSystemObject")
root = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName))
CreateObject("WScript.Shell").Run "node """ & root & "\scripts\launch.mjs""", 0, False
