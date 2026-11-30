"use client"; // ADDED: page wrapper
// ADDED: the page shows YourComponent and the agent ("Prebuilt agent" option) but no page or provider.
// A chat next to the doc's YourComponent, on the app_context_prebuilt graph (CHANGED: agent name).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { YourComponent } from "../YourComponent";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="app_context_prebuilt">
      <div className="flex h-screen">
        <div className="w-64 border-r"><YourComponent /></div>
        <div className="flex-1"><CopilotChat agentId="app_context_prebuilt" /></div>
      </div>
    </CopilotKit>
  );
}
