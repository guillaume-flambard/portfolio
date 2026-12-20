#!/usr/bin/env bash
# Checks run on each Renovate pull request by the Repair Renovate workflow (Node from the caller).
# Same steps as .github/workflows/ci.yml: install, tests, build.
set -euo pipefail
npm ci
npm run test
npm run test:snapshot
npm run test:evidence
# The build fetches Google Fonts, which sometimes fails in transit: retried like the CI.
for attempt in 1 2 3; do
  if npm run build; then exit 0; fi
  echo "build attempt $attempt failed; retrying"
  rm -rf .next
  sleep $((attempt * 4))
done
exit 1
