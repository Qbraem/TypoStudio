#!/bin/sh
# Xcode Cloud: draait na het klonen van de repo, vóór het bouwen.
# Installeert Node + de Capacitor-pakketten en kopieert de web-app (public/) naar het iOS-project.
set -e

# retry a command up to 3 times (Homebrew and npm sometimes fail on a network hiccup in Xcode Cloud)
retry(){ n=1; until "$@"; do if [ $n -ge 3 ]; then echo "failed after $n tries: $*"; return 1; fi; echo "retry $((n+1)) in 20s: $*"; n=$((n+1)); sleep 20; done; }

echo "▸ Node installeren…"
export HOMEBREW_NO_INSTALL_CLEANUP=TRUE
export HOMEBREW_NO_AUTO_UPDATE=1
if command -v node >/dev/null 2>&1; then echo "node $(node -v) is already there"; else retry brew install node; fi
node -v && npm -v

cd "$CI_PRIMARY_REPOSITORY_PATH"

echo "▸ npm-pakketten installeren…"
# npm install (niet npm ci): zo komen nieuwe plugins uit package.json altijd mee, ook als package-lock.json achterloopt
retry npm install --legacy-peer-deps --no-audit --no-fund
test -d node_modules/@capacitor/core || { echo "node_modules missing after npm install"; exit 1; }

echo "▸ Web-app naar iOS kopiëren (cap sync)…"
retry npx cap sync ios

echo "▸ Swift-pakketten opnieuw oplossen (Package.resolved bijwerken voor nieuwe plugins)…"
# Xcode Cloud zet automatisch oplossen standaard uit; even toestaan zodat de lijst opnieuw gemaakt kan worden
defaults delete com.apple.dt.Xcode IDEPackageOnlyUseVersionsFromResolvedFile 2>/dev/null || true
defaults delete com.apple.dt.Xcode IDEDisableAutomaticPackageResolution 2>/dev/null || true
defaults write com.apple.dt.Xcode IDEPackageOnlyUseVersionsFromResolvedFile -bool NO
defaults write com.apple.dt.Xcode IDEDisableAutomaticPackageResolution -bool NO
rm -f ios/App/App.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
xcodebuild -resolvePackageDependencies -project ios/App/App.xcodeproj -scheme App -disableAutomaticPackageResolution=NO 2>/dev/null \
  || xcodebuild -resolvePackageDependencies -project ios/App/App.xcodeproj -scheme App
ls -la ios/App/App.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/ || true

echo "✓ Klaar voor de build"
