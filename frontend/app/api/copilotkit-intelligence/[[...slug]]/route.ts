// CHANGED: runtime for the Threads Drawer page. The page's provider (<CopilotKitProvider runtimeUrl="/api/copilotkit">)
// has no agentId, so it asks for the "default" agent, which the quickstart runtime never registers. This is the
// quickstart's runtime route (LangSmith tab, with `intelligence` / `identifyUser`) on its own path, plus a "default"
// alias for the quickstart's sample_agent, so the main /api/copilotkit route stays as the quickstart wrote it.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const sampleAgent = new LangGraphAgent({
  deploymentUrl:  process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123",
  graphId: "sample_agent",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: {
    sample_agent: sampleAgent,
    default: sampleAgent, // CHANGED: the drawer page's provider has no agentId ("default")
  },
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
  basePath: "/api/copilotkit-intelligence", // CHANGED: own path (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
