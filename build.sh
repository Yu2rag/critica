#!/bin/bash
set -e
export JAVA_HOME=$HOME/sdk/jdk-17.0.21.1+2 PATH=$HOME/sdk/jdk-17.0.21.1+2/bin:$PATH
BT=$HOME/sdk/android/build-tools/34.0.0; PL=$HOME/sdk/android/platforms/android-34/android.jar
VER=${1:-0.1.0}; VC=${2:-1}
sed -i "s/android:versionCode=\"[0-9]*\" android:versionName=\"[^\"]*\"/android:versionCode=\"$VC\" android:versionName=\"$VER\"/" AndroidManifest.xml
cd /downloads/critica; printf "window.CRITICA_VERSION='%s';\n" "$VER" > www/ver.js; python3 mkindex.py >/dev/null; node check.js || { echo "BUILD STOPPED: duplicate check failed"; exit 1; }; python3 checkui.py || { echo "BUILD STOPPED: hardcoded UI numbers or version mismatch"; exit 1; }; rm -rf build; mkdir -p build/{res,gen,cls,apk}
$BT/aapt2 compile --dir res -o build/res.zip
$BT/aapt2 link -o build/base.apk -I $PL --manifest AndroidManifest.xml -R build/res.zip --java build/gen --min-sdk-version 23 --target-sdk-version 34
javac -source 8 -target 8 -bootclasspath $PL -d build/cls $(find src build/gen -name '*.java') 2>&1 | grep -v warning || true
$BT/d8 --lib $PL --min-api 23 --output build/apk $(find build/cls -name '*.class')
cp build/base.apk build/u.apk
(cd build/apk && zip -q -u ../u.apk classes.dex)
mkdir -p build/as/assets && cp -r www build/as/assets/www && (cd build/as && zip -q -r -0 ../u.apk assets/www/fonts && zip -q -r ../u.apk assets -x 'assets/www/fonts/*')
$BT/zipalign -f -p 4 build/u.apk build/a.apk
$BT/apksigner sign --ks keys/critica.jks --ks-pass file:keys/pass.txt --ks-key-alias critica --out Critica.apk build/a.apk
$BT/apksigner verify Critica.apk && ls -la Critica.apk
python3 figaudit.py | tail -3 || { echo "BUILD FLAG: duplicate figures"; }
python3 uicheck.py | tail -8
