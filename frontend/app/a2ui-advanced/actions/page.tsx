"use client";
// Doc: generative-ui/a2ui/advanced, "Action Handlers": the onAction interceptor and the provider with
// renderActivityMessages, verbatim. Runs on the Fixed Schema flight card, whose "Book flight" button
// declares the book_flight action (the page: "The fixed-schema guide shows this button in a full schema").
import {
  a2uiDefaultTheme,
  createA2UIMessageRenderer,
  type A2UIUserAction,
  CopilotKit, // ADDED: import (the snippet uses <CopilotKit>)
  CopilotChat, // ADDED: a chat inside the provider
} from "@copilotkit/react-core/v2";
// CHANGED: the Fixed Schema demo's catalog (doc: `import { myCatalog } from "./a2ui/catalog"`)
import { catalog as myCatalog } from "../../a2ui-fixed-schema/a2ui/catalog"; // the catalog you pass to the provider

const A2UIMessageRenderer = createA2UIMessageRenderer({
  theme: a2uiDefaultTheme,
  catalog: myCatalog,
  onAction: (action: A2UIUserAction) => {
    if (action.name === "book_flight") {
      console.info("Booking requested", action.context);
      return null;
    }
    return undefined;
  },
});

const activityRenderers = [A2UIMessageRenderer];

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-a2ui-fixed-schema" // CHANGED: the Fixed Schema runtime (doc: "/api/copilotkit")
      agent="a2ui-fixed-schema" // CHANGED: the Fixed Schema agent (the snippet names none)
      a2ui={{ catalog: myCatalog }}
      renderActivityMessages={activityRenderers}
    >
      <div style={{ height: "100vh" }}>{/* ADDED: a chat where the snippet has its ... placeholder */}
        <CopilotChat agentId="a2ui-fixed-schema" className="h-full" />
      </div>
    </CopilotKit>
  );
}
