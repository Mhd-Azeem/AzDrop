#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -f web/public/scripts/az-transfer.js && -f native/app/pubspec.yaml ]]; then
    exit 0
fi
if [[ -e native || -e web ]]; then
    echo "Use a clean checkout to materialize both upstream trees." >&2
    exit 1
fi
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
fetch_tree() {
    local url="$1" revision="$2" component="$3"
    git init -q "$work/$component"
    git -C "$work/$component" fetch -q --depth 1 "$url" "$revision"
    test "$(git -C "$work/$component" rev-parse FETCH_HEAD)" = "$revision"
    mkdir "$component"
    if [[ "$component" == native && ( "${RUNNER_OS:-${OS:-}}" == Windows* || "${OSTYPE:-}" == msys* ) ]]; then
        # The upstream root changelog is a symlink. Windows runners can use a copy.
        git -C "$work/$component" archive FETCH_HEAD | python -c '
import sys, tarfile
with tarfile.open(fileobj=sys.stdin.buffer, mode="r|") as source:
    for member in source:
        if member.name != "CHANGELOG.md":
            source.extract(member, "native", filter="data")
'
        cp "$component/app/assets/CHANGELOG.md" "$component/CHANGELOG.md"
    else
        git -C "$work/$component" archive FETCH_HEAD | tar -x -C "$component"
    fi
}
fetch_tree https://github.com/localsend/localsend.git 0b4639adc39535ced99478feb5f634c5022332a8 native
fetch_tree https://github.com/schlagmichdoch/PairDrop.git 7874a7a7fea0bcd951114a9ac02ce52899113e31 web
git apply --check upstream.patch
git apply upstream.patch
if [[ -f custom-native.patch ]]; then
    git apply --check custom-native.patch
    git apply custom-native.patch
fi
python tools/brand-icons.py
