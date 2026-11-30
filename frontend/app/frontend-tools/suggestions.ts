// ADDED: imported by the page's demo code but never shown on the page; copied from the CopilotKit showcase.
import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useFrontendToolsSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Sunset theme",
        message: "Make the background a sunset gradient.",
      },
      {
        title: "Forest theme",
        message: "Switch to a deep green forest gradient.",
      },
      {
        title: "Cosmic theme",
        message: "Make it a navy → magenta cosmic gradient.",
      },
    ],
    available: "always",
  });
}
