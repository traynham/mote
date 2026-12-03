#!/usr/bin/env bash
set -euo pipefail

root="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
output="$root/examples/docs/public/downloads"
staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT

package() {
	local source="$1" entry="$2" archive="$3"
	(cd "$root/$source" && zip -q -r -X "$staging/$archive" "$entry" -x '*/.DS_Store')
	mv "$staging/$archive" "$output/$archive"
}

mkdir -p "$output"
package tools/skills mote mote-skill.zip
package editors/nova MoteRegex.novaextension mote-regex-nova.zip
package editors/nova Peggy.novaextension peggy-nova.zip
