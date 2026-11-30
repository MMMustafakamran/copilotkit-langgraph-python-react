#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
# Each LangGraph server's langgraph.json reads "env": ".env" from its own folder.
for g in a b c; do cp backend/.env "backend/$g/.env"; done
# The doc's own override for the LangSmith-tab runtime route (harness port, never 8123/8000).
printf 'LANGGRAPH_DEPLOYMENT_URL=http://localhost:8152\n' > frontend/.env.local
# Intelligence (quickstart runtime and threads pages).
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local
else echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; threads pages are blocked"; fi
# ADDED: Voice page transcription key (the page reads OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s
' "$OPENAI_API_KEY" >> frontend/.env.local
