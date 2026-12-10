// ADDED: "use client", the imports and the component around it. Since 2026-12-10 the doc shows only the useFrontendTool call.
"use client";
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

export function DeleteOrder() {
  useFrontendTool({
    name: "deleteOrder",
    description: "Delete one of the signed-in user's orders",
    parameters: z.object({ orderId: z.string() }),
    handler: async ({ orderId }) => deleteOrder(orderId),
    webmcp: false,
  });

  return null;
}

// ADDED: deleteOrder is called above but never defined on the page. Fake: deletes nothing.
async function deleteOrder(orderId: string) {
  return orderId;
}
