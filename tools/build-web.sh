#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist
archive=dist/AZ-Drop-Web-v1.0.0-alpha.1.tar.gz
tar -czf "$archive" web/public web/server web/licenses web/package.json web/package-lock.json web/LICENSE README.md NOTICE.md SECURITY.md CHANGELOG.md docs
(cd dist && sha256sum "$(basename "$archive")" > SHA256SUMS && sha256sum -c SHA256SUMS)
