"use client";
// ADDED: mounts the doc's OrderSearch "inside your existing CopilotKitProvider", as the page says. The
// provider points at an agent that receives frontend tools (CHANGED: agent "webmcp"), with a toggle to
// check that unmounting unregisters the WebMCP tool.
import { useState } from "react";
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { OrderSearch } from "./OrderSearch";

export default function WebMcpPage() {
  const [mounted, setMounted] = useState(true);
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="webmcp">
      <main style={{ padding: 24 }}>
        <button data-testid="toggle" onClick={() => setMounted((m) => !m)}>
          {mounted ? "Unmount OrderSearch" : "Mount OrderSearch"}
        </button>
        {mounted && <OrderSearch />}
        <CopilotSidebar />
      </main>
    </CopilotKit>
  );
}
