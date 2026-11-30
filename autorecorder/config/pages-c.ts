/**
 * Group C pages (shared state, human in the loop, WebMCP, agent capabilities, sub-agents) of
 * https://docs.copilotkit.ai/langgraph-python. Spread into PAGES in pages.config.ts.
 * Graphs: backend/c/langgraph.json (LangGraph API server on 8154); agent names: frontend/harness/agents-c.ts.
 * Not registered (no runnable demo on the page): configurable, subgraphs.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/c/shared_state_read_write.py', startLine: 1, endLine: 126,
    extraTabs: [
      { filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 85 },
      { filePath: 'frontend/app/shared-state-read-write/notes-card.tsx', startLine: 1, endLine: 94 },
    ],
    prompt: 'Remember that I love hiking. Also, what is my name?',
    waitAfterPromptMs: 20000, // the text reply lands before set_notes fills the scratch pad
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness', // ✅: harness copy with agent="sample_agent" (minor note)
    ideFile: 'frontend/components/Canvas.tsx', startLine: 1, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'Hi! What can you see?',
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state-streaming',
    ideFile: 'backend/c/shared_state_streaming.py', startLine: 1, endLine: 80,
    extraTabs: [{ filePath: 'frontend/app/shared-state-streaming/page.tsx', startLine: 1, endLine: 40 }],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'backend/c/readonly_state_agent_context.py', startLine: 1, endLine: 28,
    extraTabs: [{ filePath: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74 }],
    prompt: 'What do you know about me from my context?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 31, endLine: 70,
    extraTabs: [{ filePath: 'backend/c/hitl_in_chat_agent.py', startLine: 1, endLine: 20 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'use-interrupt', name: 'Human in the Loop - Pausing the Agent for Input (useInterrupt)', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'gen-ui-interrupt',
    ideFile: 'backend/c/interrupt_agent.py', startLine: 1, endLine: 88,
    extraTabs: [{ filePath: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 66 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'interrupt-headless',
    ideFile: 'frontend/app/interrupt-headless/page.tsx', startLine: 1, endLine: 140,
    extraTabs: [{ filePath: 'backend/c/interrupt_agent.py', startLine: 1, endLine: 88 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Action Approval UI', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 1, endLine: 90,
    extraTabs: [{ filePath: 'backend/c/governed_actions.py', startLine: 1, endLine: 50 }],
    prompt: 'Send an email to bob@example.com with the subject "Invoice" saying the invoice is paid.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'webmcp', name: 'Interactivity - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    extraTabs: [{ filePath: 'frontend/app/webmcp/page.tsx', startLine: 1, endLine: 22 }],
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'agent-app-context-graph', name: 'Readables (Agent App Context) - Custom graph', videoName: 'ReadablesCustomGraph',
    docPath: 'agent-app-context', route: 'agent-app-context/custom',
    ideFile: 'backend/c/app_context.py', startLine: 1, endLine: 53,
    extraTabs: [{ filePath: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 24 }],
    prompt: 'Who are my colleagues?',
  },
  {
    id: 'agent-app-context-prebuilt', name: 'Readables (Agent App Context) - Prebuilt agent', videoName: 'ReadablesPrebuilt',
    docPath: 'agent-app-context', route: 'agent-app-context/prebuilt',
    ideFile: 'backend/c/app_context_prebuilt.py', startLine: 1, endLine: 14,
    extraTabs: [{ filePath: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 24 }],
    prompt: 'Who are my colleagues?',
  },
  {
    id: 'guardrails', name: 'Guardrails & DLP', videoName: 'Guardrails',
    docPath: 'guardrails', route: 'guardrails',
    ideFile: 'backend/c/guardrails_agent.py', startLine: 1, endLine: 29,
    extraTabs: [{ filePath: 'backend/c/guardrails.py', startLine: 1, endLine: 112 }],
    // The page's own "Try it" message, plus a question that shows what the model received.
    prompt: 'My email is jane@example.com. Repeat back exactly what email address you received.',
  },
  {
    id: 'subagents', name: 'Agent Capabilities - Sub-Agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/c/subagents.py', startLine: 1, endLine: 248,
    extraTabs: [
      { filePath: 'backend/c/src/agents/_header_forwarding_middleware.py', startLine: 1, endLine: 8 },
      { filePath: 'frontend/app/subagents/page.tsx', startLine: 1, endLine: 107 },
    ],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    // The Subgraphs page's own snippet is one useAgent call; its Demo/Code view is the Sub-agents demo
    // (subagents.py, page.tsx, delegation-log.tsx), so the take films that demo.
    id: 'subgraphs', name: 'Agent Capabilities - Subgraphs', videoName: 'Subgraphs',
    docPath: 'subgraphs', route: 'subagents',
    ideFile: 'frontend/app/subagents/page.tsx', startLine: 1, endLine: 107,
    extraTabs: [{ filePath: 'backend/c/subagents.py', startLine: 1, endLine: 248 }],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
