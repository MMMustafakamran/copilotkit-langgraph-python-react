// CHANGED: agent names the B2 guide pages use but no doc step registers (Components and surfaces pages).
// Graphs served by backend/b/langgraph.json (LangGraph API server on port 8153).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/b/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8153", graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  // Components and surfaces pages (generative-ui/components/*): the CopilotKitMiddleware agent.
  "genui-components": at("genui_components"),
};
