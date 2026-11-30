// ADDED: page.tsx imports `Chat` from "./chat", which the page never shows ("use your own chat in
// place of the demo's Chat component"). A plain CopilotChat on the page's agent.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return <CopilotChat agentId="declarative-gen-ui" className="h-full rounded-2xl" />;
}
