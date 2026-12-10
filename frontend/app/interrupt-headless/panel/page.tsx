"use client";
// The page's simplest pattern, HeadlessInterruptPanel (useInterrupt with renderInChat: false), verbatim.
// ADDED: "use client", the imports (the snippet has none), the provider and the default export.
// Not in the recorder: the clip films /interrupt-headless, the page's full demo.
import { CopilotKit, useAgent, useCopilotKit, useInterrupt } from "@copilotkit/react-core/v2";

const SLOTS = [
  { iso: "2026-11-03T15:00:00Z", label: "Tue 3 PM" },
  { iso: "2026-11-04T10:00:00Z", label: "Wed 10 AM" },
];

function HeadlessInterruptPanel() {
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: "interrupt-headless" });

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  const interruptElement = useInterrupt({
    agentId: "interrupt-headless",
    renderInChat: false,
    render: ({ interrupt, resolve, cancel }) => (
      <div>
        <p>Pick a slot for {interrupt?.message ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => cancel()}>Cancel</button>
      </div>
    ),
  });

  if (interruptElement) {
    return interruptElement;
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}

export default function HeadlessInterruptPanelPage() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt-headless">
      <HeadlessInterruptPanel />
    </CopilotKit>
  );
}
