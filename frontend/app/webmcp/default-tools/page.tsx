"use client";
// The page's "Expose every tool" section (added to the doc on 2026-12-04): the provider from its
// layout.tsx snippet with `defaultWebMCPTools`, the doc's OrderSearch (webmcp annotations) and its
// DeleteOrder ("Keep one tool private", webmcp: false) mounted inside it.
// CHANGED: the snippet is a layout.tsx fragment with `{children}`; here it wraps this route's content.
// ADDED: the import (the snippet has none). No agent prop: the snippet sets none, and WebMCP calls
// do not go through an agent. Not in the recorder: the clip films /webmcp (unchanged doc code).
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { OrderSearch } from "../OrderSearch";
import { DeleteOrder } from "./DeleteOrder";

export default function WebMcpDefaultToolsPage() {
  const children = (
    <main style={{ padding: 24 }}>
      <OrderSearch />
      <DeleteOrder />
    </main>
  );
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" defaultWebMCPTools>
      {children}
    </CopilotKitProvider>
  );
}
