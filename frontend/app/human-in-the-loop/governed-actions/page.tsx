"use client"; // ADDED: page wrapper
// ADDED: the doc shows the approval components and the LangGraph Python send_email tool, but no page,
// provider or agent. A chat on the governed_actions graph (backend/c/governed_actions.py: the page's
// send_email tool with interrupt()), with the page's two components mounted.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionApproval, GovernedActionTool } from "./governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="governed-actions">
      <GovernedActionApproval />
      <GovernedActionTool />
      <div style={{ height: "100vh" }}>
        <CopilotChat agentId="governed-actions" />
      </div>
    </CopilotKit>
  );
}
