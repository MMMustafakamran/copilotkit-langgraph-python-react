"use client";
// Doc: generative-ui/components/standard-catalog "Drop components" (appUI with standardUI.omit), verbatim.
// ADDED: provider + chat around the catalog. CHANGED: agentId genui-components.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      <div style={{ height: "100vh" }}><CopilotChat agentId="genui-components" /></div>
    </CopilotKitProvider>
  );
}
