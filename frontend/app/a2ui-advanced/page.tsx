"use client";
// Doc: generative-ui/a2ui/advanced, "Custom A2UI Progress Renderer" step 2 (src/app/page.tsx), with the
// page's own line "If you also pass a catalog, put both in the same object" applied: the Dynamic Schema
// catalog, so the agent has something to build ("Ask the agent for a sales dashboard").
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { A2UIProgress } from "@/components/a2ui-progress";
import { myCatalog } from "../declarative-gen-ui/a2ui/catalog"; // CHANGED: the Dynamic Schema demo's catalog

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-declarative-gen-ui" // CHANGED: the Dynamic Schema runtime (doc: "/api/copilotkit")
      agent="declarative-gen-ui" // CHANGED: the Dynamic Schema agent (the snippet names none)
      a2ui={{ catalog: myCatalog, loadingComponent: A2UIProgress }}
    >
      <div style={{ height: "100vh", display: "flex" }}>{/* ADDED: full-height layout */}
        <CopilotChat className="flex-1" />
      </div>
    </CopilotKit>
  );
}
