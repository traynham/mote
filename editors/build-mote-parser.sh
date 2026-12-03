#!/usr/bin/env bash
set -euo pipefail

root="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
src="$root/tree-sitter-mote/src"
library="$root/nova/Mote.novaextension/Syntaxes/libtree-sitter-mote.dylib"

clang -arch arm64 -arch x86_64 -mmacosx-version-min=11.0 -O2 \
	-I"$src" -dynamiclib "$src/parser.c" "$src/scanner.c" \
	-Wl,-install_name,@rpath/libtree-sitter-mote.dylib -o "$library"
codesign --force --sign - "$library"
