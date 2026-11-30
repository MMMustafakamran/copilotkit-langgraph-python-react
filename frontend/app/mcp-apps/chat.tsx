"use client";
// ADDED: page.tsx imports ./chat, which the page never shows (its Code tab has page.tsx, route.ts and the agent); from the CopilotKit showcase.

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useMcpAppsSuggestions } from "./suggestions";

export function Chat() {
  useMcpAppsSuggestions();
  return <CopilotChat agentId="mcp-apps" className="h-full rounded-2xl" />;
}
