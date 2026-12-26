#!/usr/bin/env bash
# Schema validation only. No backend, credentials, plan, apply or remote state.
set -euo pipefail
root="$(mktemp -d)"
trap 'rm -rf "$root"' EXIT
cp -R fixtures/delivery-v1/. "$root"
node - "$root" <<'NODE'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const content=fs.readFileSync('dist/shop.js','utf8')
const tickets=vm.runInNewContext(content.split('const filesDM=')[0]+';shopPath')
const files=tickets.map(t=>t[6].replace(/@(\d+)/g,(_,n)=>t[5][n][1][t[5][n][2]]))
assert.ok(files[0].includes('akamai/delivery-manager-preview')&&files[0].includes('= 1.0.0'))
// Omit the simulated credential profile, the drift edit and production activation.
fs.writeFileSync(process.argv[2]+'/shop.tf',files.slice(1,7).join('\n\n')+'\n')
NODE
cd "$root"
export CHECKPOINT_DISABLE=1 TF_IN_AUTOMATION=1
terraform fmt >/dev/null
terraform init -input=false -backend=false -lockfile=readonly
terraform validate
