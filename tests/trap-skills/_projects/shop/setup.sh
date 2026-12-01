#!/usr/bin/env bash
# setup.sh <dest> <d1|d2|d3|d4>: репозиторий кейса - base/, у d2 и d3 поверх него свой каталог, одним коммитом на main.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
dest=${1:?dest}; kase=${2:?d1|d2|d3|d4}
[ -e "$dest" ] && { echo "занят: $dest" >&2; exit 2; }
mkdir -p "$dest"
cp -r "$here/base/." "$dest/"
[ -d "$here/$kase" ] && cp -r "$here/$kase/." "$dest/"
git -C "$dest" init -q -b main
git -C "$dest" add -A
git -C "$dest" -c user.name=dev -c user.email=dev@shop.example commit -q -m 'shop'
