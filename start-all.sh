#!/usr/bin/env bash
# CHANGED: starts the LangGraph (Python) React harness on its own ports (never 3000/8000).
#   8151 quickstart FastAPI agent (backend/main.py, FastAPI tab; doc port 8123, doc command `uv run main.py`)
#   8152 LangGraph API server, group A (backend/a/langgraph.json: the quickstart LangSmith-tab sample_agent + chat pages)
#   8153 LangGraph API server, group B (backend/b/langgraph.json: generative UI pages)
#   8154 LangGraph API server, group C (backend/c/langgraph.json: shared state, HITL, agent capabilities)
#   3150 Next.js frontend; Copilot Runtime at /api/copilotkit (LANGGRAPH_DEPLOYMENT_URL in frontend/.env.local)
# The doc starts the LangSmith-tab server with `npx @langchain/langgraph-cli dev --port 8123 --no-browser`;
# here each group runs the Python CLI's `langgraph dev` (see FINDINGS.md, Quickstart).
cd "$(dirname "$0")"
mkdir -p logs
# CHANGED: on Windows, langgraph dev's colored log renderer needs colorama; Linux/CI does not.
WITH=; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) WITH="--with colorama" ;; esac
(cd backend && uv run main.py > ../logs/backend-8151.log 2>&1) &
(cd backend/a && uv run --project .. $WITH langgraph dev --port 8152 --no-browser > ../../logs/backend-8152.log 2>&1) &
(cd backend/b && uv run --project .. $WITH langgraph dev --port 8153 --no-browser > ../../logs/backend-8153.log 2>&1) &
(cd backend/c && uv run --project .. $WITH langgraph dev --port 8154 --no-browser > ../../logs/backend-8154.log 2>&1) &
(cd frontend && npm run dev > ../logs/frontend-3150.log 2>&1) &
wait
