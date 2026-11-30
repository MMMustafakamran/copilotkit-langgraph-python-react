"use client"; // CHANGED: Next route needs a client component
// Doc: https://docs.copilotkit.ai/langgraph-python/prebuilt-components/copilot-threads-drawer (app/page.tsx, first snippet), verbatim
import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    // CHANGED: doc runtimeUrl "/api/copilotkit"; this route is the quickstart runtime plus a "default" agent alias
    // (app/api/copilotkit-intelligence), because this provider has no agentId.
    <CopilotKitProvider runtimeUrl="/api/copilotkit-intelligence">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
