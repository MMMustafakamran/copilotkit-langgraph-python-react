"use client"; // [!code highlight]
// Quickstart app/page.tsx + the app/providers.tsx provider, for the FastAPI tab.
// CHANGED: the root layout's provider serves the LangSmith-tab runtime; this route wraps the same
// page in the doc's provider pointed at the FastAPI-tab runtime (/api/copilotkit-fastapi).

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { CopilotSidebar } from "@copilotkit/react-core/v2"; // [!code highlight:1]

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-fastapi" agentId="sample_agent" useSingleEndpoint={false}>
      <main>
        <h1>Your App</h1>
        {/* [!code highlight:1] */}
        <CopilotSidebar />
      </main>
    </CopilotKitProvider>
  );
}
