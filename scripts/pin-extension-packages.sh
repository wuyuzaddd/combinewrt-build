#!/usr/bin/env bash
# Pin package specs to the versions in the extension feed manifest.
#
# Usage: pin-extension-packages.sh <extension-selected.tsv> < specs.txt
#
# Reads one package spec per line (either `name` or `name=version`) and, when
# the extension manifest contains that name, rewrites it to
# `name=<feed version>`. This forces apk to select the curated extension build
# even when an official feed carries the same name at a higher version.
set -euo pipefail

tsv="${1:?usage: pin-extension-packages.sh <extension-selected.tsv>}"
if [ ! -f "$tsv" ]; then
  echo "pin-extension-packages: missing $tsv" >&2
  exit 1
fi

while IFS= read -r spec; do
  [ -z "$spec" ] && continue
  name="${spec%%=*}"
  version="$(awk -F'\t' -v p="$name" '$1 == p { print $2; found = 1; exit } END { exit !found }' "$tsv" || true)"
  if [ -n "$version" ]; then
    printf '%s=%s\n' "$name" "$version"
  else
    printf '%s\n' "$spec"
  fi
done
