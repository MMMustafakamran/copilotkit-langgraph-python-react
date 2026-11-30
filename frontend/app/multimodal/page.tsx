"use client"; // CHANGED: Next route needs a client component
// Doc: https://docs.copilotkit.ai/langgraph-python/multimodal-attachments ("Quick start"), verbatim
// inside a route wrapper. CHANGED: the page assumes "a working CopilotChat" and never registers
// "my-agent"; registered in frontend/harness/agents-a.ts (the quickstart's sample_agent graph).
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
      {/* --- Doc --- */}
<CopilotChat
  agentId="my-agent"
  attachments={{ enabled: true }} // [!code highlight]
/>
      {/* --- end doc --- */}
    </div>
  );
}
