# Builds a debug APK of the gift app on Windows.
#   npm run apk       -> builds <AppName>.apk in the project folder
#   npm run apk:run   -> also starts an emulator (or uses a connected phone), installs and launches it
#
# Requirements: Node.js, a JDK 21 and the Android SDK (both come with Android Studio).
# If JAVA_HOME / ANDROID_HOME are not set, pass them:  .\build-apk.ps1 -Jdk 'C:\...\jbr' -Sdk 'C:\...\Android\Sdk'
param(
  [switch]$Run,
  [string]$Avd,                 # emulator name for -Run (default: first one found)
  [string]$Jdk = $env:JAVA_HOME,
  [string]$Sdk = $(if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { "$env:LOCALAPPDATA\Android\Sdk" }),
  [string]$BuildDir             # optional: build in a copy at this path (see note below)
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
if (-not $Jdk) {
  $studioJbr = "$env:ProgramFiles\Android\Android Studio\jbr"
  if (Test-Path $studioJbr) { $Jdk = $studioJbr } else { throw 'No JDK found. Install Android Studio or pass -Jdk <path>.' }
}
if (-not (Test-Path $Sdk)) { throw "Android SDK not found at '$Sdk'. Pass -Sdk <path>." }
$env:JAVA_HOME = $Jdk
$env:ANDROID_HOME = $Sdk
$env:ANDROID_SDK_ROOT = $Sdk
$adb = "$Sdk\platform-tools\adb.exe"

$cfg = Get-Content "$root\capacitor.config.json" -Raw | ConvertFrom-Json
$apkName = ($cfg.appName -replace '[^\w\-]', '') + '.apk'
if ($apkName -eq '.apk') { $apkName = 'app.apk' }

Set-Location $root
npm run sync
if ($LASTEXITCODE) { throw 'npm run sync failed' }

# Gradle can fail when the project path contains non-ASCII characters
# (e.g. a localised "Desktop" folder). Automatically build in an ASCII-only copy in that case.
if (-not $BuildDir -and ($root -match '[^\x00-\x7F]')) { $BuildDir = Join-Path $env:TEMP 'gift-app-build' }
$build = $root
if ($BuildDir) {
  $build = $BuildDir
  robocopy $root $build /MIR /NFL /NDL /NJH /NJS /NP /XD build .gradle .git .claude /XF *.apk | Out-Null
  if ($LASTEXITCODE -ge 8) { throw 'copying the project failed' }
  Write-Host "Building in $build"
}
"sdk.dir=$($Sdk -replace '\\', '\\' -replace ':', '\:')" | Set-Content -Encoding ascii "$build\android\local.properties"

Push-Location "$build\android"
.\gradlew.bat assembleDebug --console=plain
$code = $LASTEXITCODE
Pop-Location
if ($code) { throw 'Gradle build failed' }

Copy-Item "$build\android\app\build\outputs\apk\debug\app-debug.apk" "$root\$apkName" -Force
Write-Host "APK ready: $root\$apkName" -ForegroundColor Green

if (-not $Run) { return }

& $adb start-server | Out-Null
if (-not ((& $adb devices) -match "`tdevice$")) {
  if (-not $Avd) { $Avd = (& "$Sdk\emulator\emulator.exe" -list-avds | Select-Object -First 1) }
  if (-not $Avd) { throw 'No device connected and no emulator found. Create one in Android Studio > Device Manager.' }
  Write-Host "Starting emulator ($Avd)..."
  Start-Process "$Sdk\emulator\emulator.exe" -ArgumentList "-avd $Avd"
  & $adb wait-for-device
  do { Start-Sleep 2 } until ((& $adb shell getprop sys.boot_completed 2>$null) -match '1')
}
& $adb install -r "$root\$apkName"
& $adb shell monkey -p $cfg.appId -c android.intent.category.LAUNCHER 1 | Out-Null
Write-Host 'App launched.' -ForegroundColor Green
