// ADDED: the Headless UI page shows chat.tsx for the "headless-simple" demo but not the route that mounts it; copied from the CopilotKit showcase.
"use client";

/**
 * Headless = bring-your-own-UI. Simple = the smallest possible chat using
 * the two core hooks (`useAgent` + `useCopilotKit`), styled with shadcn/ui.
 */

import { CopilotKit } from "@copilotkit/react-core/v2";
import { Chat } from "./chat";

export default function HeadlessSimpleDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="headless-simple">
      <Chat />
    </CopilotKit>
  );
}
