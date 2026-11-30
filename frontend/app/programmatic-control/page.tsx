"use client";
// ADDED: the page shows AgentTrigger but not where to mount it or which agentId to pass. Provider + a chat
// (to see the messages the button sends) on the page's own graph (backend/a/frontend_tools.py).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "./AgentTrigger";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="programmatic_control">
      <div style={{ padding: 12 }}>
        <AgentTrigger agentId="programmatic_control" />
      </div>
      <div style={{ height: "85vh" }}>
        <CopilotChat agentId="programmatic_control" />
      </div>
    </CopilotKit>
  );
}
