#!/usr/bin/env sh
set -eu
npm run lint:check
npm run typecheck
npm test
