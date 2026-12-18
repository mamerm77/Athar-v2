Unicode true
!include "MUI2.nsh"
Name "ATHAR"
OutFile "/home/claude/ATHAR-Setup-2.69.0.exe"
InstallDir "$LOCALAPPDATA\Programs\ATHAR"
InstallDirRegKey HKCU "Software\ATHAR" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
VIProductVersion "2.69.0.0"
VIAddVersionKey "ProductName" "ATHAR"
VIAddVersionKey "CompanyName" "Moh Amer"
VIAddVersionKey "FileDescription" "ATHAR Setup"
VIAddVersionKey "FileVersion" "2.69.0"
VIAddVersionKey "LegalCopyright" "Moh Amer"
!define MUI_ICON "/home/claude/athar-desktop/build/icon.ico"
!define MUI_UNICON "/home/claude/athar-desktop/build/icon.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\ATHAR.exe"
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Arabic"
Section "ATHAR" SecMain
  SetOutPath "$INSTDIR"
  ; close a running copy first
  nsExec::Exec 'taskkill /IM ATHAR.exe /F'
  File /r "/tmp/win3/ATHAR/*.*"
  WriteRegStr HKCU "Software\ATHAR" "InstallDir" "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall ATHAR.exe"
  CreateDirectory "$SMPROGRAMS\ATHAR"
  CreateShortcut "$SMPROGRAMS\ATHAR\ATHAR.lnk" "$INSTDIR\ATHAR.exe"
  CreateShortcut "$SMPROGRAMS\ATHAR\Uninstall ATHAR.lnk" "$INSTDIR\Uninstall ATHAR.exe"
  CreateShortcut "$DESKTOP\ATHAR.lnk" "$INSTDIR\ATHAR.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "DisplayName" "ATHAR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "DisplayVersion" "2.69.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "Publisher" "Moh Amer"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "DisplayIcon" "$INSTDIR\ATHAR.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "UninstallString" '"$INSTDIR\Uninstall ATHAR.exe"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR" "NoRepair" 1
SectionEnd
Section "Uninstall"
  nsExec::Exec 'taskkill /IM ATHAR.exe /F'
  RMDir /r "$INSTDIR"
  Delete "$SMPROGRAMS\ATHAR\ATHAR.lnk"
  Delete "$SMPROGRAMS\ATHAR\Uninstall ATHAR.lnk"
  RMDir "$SMPROGRAMS\ATHAR"
  Delete "$DESKTOP\ATHAR.lnk"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\ATHAR"
  DeleteRegKey HKCU "Software\ATHAR"
SectionEnd
