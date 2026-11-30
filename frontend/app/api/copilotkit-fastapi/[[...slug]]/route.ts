// Quickstart, "Use an existing agent", Setup Copilot Runtime, FastAPI tab.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
// [!code highlight]
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    // [!code highlight:3]
    sample_agent: new HttpAgent({
      // CHANGED: doc `process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123"`; here that
      // variable names the LangSmith-tab server, the FastAPI main.py runs on 8151.
      url:  process.env.FASTAPI_AGENT_URL || "http://localhost:8151",
    }),
  },
  // [!code highlight:8]
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Threads are per-user. Without this, every visitor shares one history.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-fastapi", // CHANGED: own path for the FastAPI tab (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
