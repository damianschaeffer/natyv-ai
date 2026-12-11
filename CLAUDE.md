# Natyv AI agent instructions

## Runner and deployment policy

GitHub-hosted runners are banned in every private repository. Keep GitHub Actions disabled in `natyv-ai` and every repo except `damianschaeffer/mission-control`. Mission Control is the only approved Actions exception, and every one of its jobs must run on Damian's Mac mini with labels `[self-hosted, macOS, ARM64, mission-control-mac]`. Jobs must queue when that Mac is offline; never use a hosted fallback.

The Mission Control runner does not enable Actions or automatic deployment for Natyv AI. Do not enable or dispatch this repository's workflows. Keep its deployment on the separately approved route for this repo. Do not claim Mission Control automation is working until a successful self-hosted run is verified, and do not confuse deployment automation with automatic PR merging.

Do not place or request provider credentials in cloud agent environments.

Current Mission Control runner evidence: https://github.com/damianschaeffer/mission-control/blob/unified-ops-pipeline/docs/deploy/self-hosted-runner-status-2026-12-11.md.
