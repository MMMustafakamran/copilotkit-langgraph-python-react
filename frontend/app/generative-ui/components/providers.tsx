// CHANGED: the doc's app/providers.tsx (step 3, "Turn on generative UI"), kept in this route's folder so
// the other routes keep the quickstart provider.
"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: agentId="genui-components" (the doc's provider names no agent; this runtime has no "default")
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="genui-components" generativeUI={{ ui: standardUI }}>
      {children}
    </CopilotKitProvider>
  );
}
