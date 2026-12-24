#!/usr/bin/env bash
# Monta e assina o aplicativo. Uso: SERVIDOR=https://... CHAVE=arquivo.p12 SENHA=... bash montar.sh <número da versão>
set -euo pipefail
cd "$(dirname "$0")"
V=${1:-1}; S=saida; rm -rf $S; mkdir -p $S/classes $S/dex; cp -r assets $S/assets
case "${SERVIDOR:?defina SERVIDOR}" in https://*) ;; *) echo 'SERVIDOR precisa ser https'; exit 1;; esac
sed -i "s#<meta name=\"servidor\" content=\"\">#<meta name=\"servidor\" content=\"$SERVIDOR\">#" $S/assets/index.html; grep -q "content=\"$SERVIDOR\"" $S/assets/index.html
if [ -n "${ANDROID_HOME:-}" ]; then
  BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1); PATH="$BT:$PATH"
  JAR="$ANDROID_HOME/platforms/android-34/android.jar"
else JAR=${ANDROID_JAR:?defina ANDROID_HOME ou ANDROID_JAR}; fi
aapt package -f -M AndroidManifest.xml -S res -A $S/assets -I "$JAR" --version-code "$V" --version-name "1.$V" -F $S/base.apk
javac -nowarn -encoding UTF-8 --release 8 -cp "$JAR" -d $S/classes $(find java -name '*.java')
if command -v d8 >/dev/null; then d8 --release --min-api 26 --lib "$JAR" --output $S/dex $(find $S/classes -name '*.class')
else dalvik-exchange --dex --min-sdk-version=26 --output=$S/dex/classes.dex $S/classes; fi
(cd $S/dex && zip -q ../base.apk classes.dex)
zipalign -f 4 $S/base.apk $S/alinhado.apk
export SENHA
apksigner sign --ks "$CHAVE" --ks-type PKCS12 --ks-pass env:SENHA --min-sdk-version 26 --out $S/recanto-das-flores.apk $S/alinhado.apk
apksigner verify --min-sdk-version 26 $S/recanto-das-flores.apk
echo "pronto: $S/recanto-das-flores.apk"
