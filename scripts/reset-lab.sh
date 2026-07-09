#!/bin/sh
set -eu

git reset --hard lab-vulnerable-baseline
git clean -fd
