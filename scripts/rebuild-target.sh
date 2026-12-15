#!/usr/bin/env bash
# What a rebuild releases: an integration branch's head, unless it is already released (doc-6, Rebuilds).
# Usage: rebuild-target.sh <branch>, in a clone whose origin is the repo.
# Prints "sha=<sha>" and "notes=<release note>".
set -euo pipefail

branch=${1:?usage: rebuild-target.sh <branch>}

if [[ ! $branch =~ ^[^/]+/[^/]+$ || $branch == refs/* || $branch == lume-* || $branch == renovate/* || $branch == main ]]; then
  echo "$branch is not an integration branch: give one named <a>/<b>, never main, a task branch or a Renovate branch" >&2
  exit 1
fi

sha=$(git ls-remote --heads origin "refs/heads/$branch" | awk '{ print $1 }')
[[ -n $sha ]] || { echo "no branch $branch in origin" >&2; exit 1; }

released=$(git ls-remote --tags origin 'refs/tags/v*' |
  awk -v sha="$sha" '$1 == sha { sub(/^refs\/tags\//, "", $2); sub(/\^\{\}$/, "", $2); print $2; exit }')
if [[ -n $released ]]; then
  echo "$branch's head $sha is already released as $released" >&2
  exit 1
fi

printf 'sha=%s\nnotes=Rebuild of %s at %s (patch)\n' "$sha" "$branch" "${sha:0:7}"
