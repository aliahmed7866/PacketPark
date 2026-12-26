#!/usr/bin/env bash
set -euo pipefail
root="$(mktemp -d)"
trap 'rm -rf "$root"' EXIT
cp -R fixtures/ttl-v1/. "$root"
cd "$root"
export CHECKPOINT_DISABLE=1 TF_IN_AUTOMATION=1
terraform fmt -recursive -check
terraform init -input=false
terraform validate
for ttl in -1 0.5 86401; do
  if terraform plan -input=false -var="seconds=$ttl" >failure.log 2>&1; then exit 1; fi
  grep -q 'whole seconds' failure.log
done
terraform plan -input=false -var=seconds=0 >/dev/null
terraform plan -input=false -out=shop.plan
terraform show -json shop.plan | python3 -c '
import sys, json
p=json.load(sys.stdin)
assert [(c["address"],c["change"]["actions"],c["change"]["after"]["input"]) for c in p["resource_changes"]]==[("module.shop.terraform_data.image",["create"],300)]
'
terraform apply -input=false shop.plan
test "$(terraform output -raw seconds)" = 300
terraform plan -input=false -detailed-exitcode
