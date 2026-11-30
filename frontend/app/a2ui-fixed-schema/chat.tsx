// ADDED: page.tsx imports `Chat` from "./chat", which the page never shows. A plain CopilotChat on
// the page's agent.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return <CopilotChat agentId="a2ui-fixed-schema" className="h-full rounded-2xl" />;
}
