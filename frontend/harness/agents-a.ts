// CHANGED: agent names the guide pages use but no doc step registers. One group file per builder.
// Group A: graphs served by backend/a/langgraph.json (LangGraph API server on port 8152).
// The mapping follows each page's Code-tab route.ts (chrome/UI demos use the default "sample_agent" graph,
// here the quickstart's own agent; the others use the graph the Code tab names).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/a/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8152", graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  agentic_chat: at("agentic_chat"), // prebuilt-components/chat
  "prebuilt-sidebar": at("sample_agent"), // prebuilt-components/sidebar
  "prebuilt-popup": at("sample_agent"), // prebuilt-components/popup
  "chat-customization-css": at("sample_agent"), // custom-look-and-feel/css
  "chat-slots": at("sample_agent"), // custom-look-and-feel/slots
  "headless-simple": at("sample_agent"), // custom-look-and-feel/headless-ui
  "headless-complete": at("sample_agent"), // custom-look-and-feel/headless-ui (the page gives no agent for it)
  "reasoning-default": at("reasoning_agent"), // generative-ui/reasoning, reasoning-messages
  "reasoning-custom": at("reasoning_agent"), // generative-ui/reasoning, reasoning-messages
  "my-agent": at("sample_agent"), // multimodal-attachments (the page assumes "a working CopilotChat")
  frontend_tools: at("frontend_tools"), // frontend-tools
  programmatic_control: at("frontend_tools"), // programmatic-control (its step 2 agent is frontend_tools.py)
};
