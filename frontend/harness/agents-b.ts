// CHANGED: agent names the guide pages use but no doc step registers. One group file per builder.
// Group B: graphs served by backend/b/langgraph.json (LangGraph API server on port 8153).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/b/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8153", graphId, langsmithApiKey: "" });

// Names and graph ids as the pages' Code-tab route.ts registers them.
export const harnessAgents: Record<string, LangGraphAgent> = {
  "gen-ui-tool-based": at("gen_ui_tool_based"), // generative-ui/tool-based
  "tool-rendering": at("tool_rendering"), // generative-ui/tool-rendering (per-tool renderers)
  "tool-rendering-default-catchall": at("tool_rendering"), // same page, default catch-all
  "tool-rendering-custom-catchall": at("tool_rendering"), // same page, custom catch-all
  // generative-ui/state-rendering uses "shared-state-streaming" (group C, same Code tab as shared-state/streaming).
};
