// CHANGED: agent names the guide pages use but no doc step registers. One group file per builder.
// Group C: graphs served by backend/c/langgraph.json (LangGraph API server on port 8154).
// Names and graph ids follow the route.ts in the pages' Demo/Code tabs where one is shown.
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/c/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8154", graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  "shared-state-read-write": at("shared_state_read_write"), // shared-state
  "shared-state-streaming": at("shared_state_streaming"), // shared-state/streaming
  "readonly-state-agent-context": at("readonly_state_agent_context"), // shared-state/agent-readonly
  "hitl-in-chat": at("hitl_in_chat"), // human-in-the-loop
  "gen-ui-interrupt": at("interrupt_agent"), // human-in-the-loop/useInterrupt
  "interrupt-headless": at("interrupt_agent"), // human-in-the-loop/headless
  "governed-actions": at("governed_actions"), // human-in-the-loop/governed-actions
  webmcp: at("frontend_tools_c"), // webmcp
  app_context: at("app_context"), // agent-app-context (Custom graph)
  app_context_prebuilt: at("app_context_prebuilt"), // agent-app-context (Prebuilt agent)
  guardrails: at("guardrails"), // guardrails
  subagents: at("subagents"), // multi-agent/subagents
};
