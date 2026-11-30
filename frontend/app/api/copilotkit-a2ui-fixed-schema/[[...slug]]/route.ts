// Generative UI - Fixed Schema A2UI, "Turn off tool injection on the runtime" (app/api/copilotkit/route.ts).
// The page's page.tsx points at runtimeUrl="/api/copilotkit-a2ui-fixed-schema"; the runtime snippet is mounted there.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// ADDED: the snippet uses `agent` without defining it; the Code tab's route.ts maps
// "a2ui-fixed-schema" to the `a2ui_fixed` graph, served here by the group B LangGraph server.
const agent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8153", // CHANGED: group B LangGraph server (never 8000)
  graphId: "a2ui_fixed",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
});

// ADDED: the snippet stops at the runtime; handler and catch-all mount as in the quickstart route.
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed-schema", // CHANGED: the page's runtimeUrl (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
