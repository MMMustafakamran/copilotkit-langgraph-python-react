/**
 * Group B1 pages (generative UI: tool-based, tool rendering, state rendering, JSON Render, Hashbrown,
 * MCP Apps, Open Generative UI) of docs.copilotkit.ai/langgraph-python. Spread into PAGES in pages.config.ts.
 * Graphs: backend/b/langgraph.json (LangGraph API server on 8153); agent names on the main runtime in
 * frontend/harness/agents-b.ts, the rest on each page's own runtime (frontend/app/api/copilotkit-*).
 */
export const PAGES_B = [
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: 'gen-ui-tool-based',
    ideFile: 'frontend/app/gen-ui-tool-based/page.tsx', startLine: 1, endLine: 48,
    extraTabs: [
      { filePath: 'frontend/app/gen-ui-tool-based/bar-chart.tsx', startLine: 1, endLine: 40 },
      { filePath: 'backend/b/gen_ui_tool_based.py', startLine: 1, endLine: 34 },
    ],
    prompt: 'Show me a pie chart of my monthly expenses: rent 1200, food 400, transport 150.',
  },
  {
    id: 'tool-rendering', name: 'Generative UI - Tool Call Rendering (per-tool)', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering',
    ideFile: 'frontend/app/tool-rendering/page.tsx', startLine: 135, endLine: 271,
    extraTabs: [{ filePath: 'backend/b/tool_rendering_agent.py', startLine: 1, endLine: 56 }],
    prompt: "What's the weather in San Francisco?",
  },
  {
    id: 'tool-rendering-default', name: 'Generative UI - Tool Call Rendering (default catch-all)', videoName: 'ToolRenderingDefault',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-default-catchall',
    ideFile: 'frontend/app/tool-rendering-default-catchall/page.tsx', startLine: 1, endLine: 57,
    prompt: 'Find flights from SFO to JFK.',
  },
  {
    id: 'tool-rendering-custom', name: 'Generative UI - Tool Call Rendering (custom catch-all)', videoName: 'ToolRenderingCustom',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-custom-catchall',
    ideFile: 'frontend/app/tool-rendering-custom-catchall/page.tsx', startLine: 1, endLine: 64,
    extraTabs: [{ filePath: 'frontend/app/tool-rendering-custom-catchall/custom-catchall-renderer.tsx', startLine: 1, endLine: 60 }],
    prompt: 'Roll a d20',
  },
  {
    id: 'state-rendering', name: 'Generative UI - State Rendering', videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering', route: 'shared-state-streaming',
    // Same Code tab (page.tsx, document-view.tsx, shared_state_streaming.py) as shared-state/streaming:
    // same route and agent ("shared-state-streaming", group C).
    ideFile: 'frontend/app/shared-state-streaming/page.tsx', startLine: 1, endLine: 40,
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    docPath: 'generative-ui/json-render', route: 'declarative-json-render',
    ideFile: 'frontend/app/declarative-json-render/page.tsx', startLine: 1, endLine: 19,
    extraTabs: [
      { filePath: 'frontend/app/declarative-json-render/chat.tsx', startLine: 1, endLine: 25 },
      { filePath: 'frontend/app/api/copilotkit-declarative-json-render/route.ts', startLine: 13, endLine: 53 },
      { filePath: 'backend/b/byoc_json_render_agent.py', startLine: 145, endLine: 161 },
    ],
    prompt: 'Show me the sales dashboard with metrics and a revenue chart',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'hashbrown', name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'declarative-hashbrown',
    ideFile: 'frontend/app/declarative-hashbrown/page.tsx', startLine: 1, endLine: 30,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-declarative-hashbrown/route.ts', startLine: 13, endLine: 51 },
      { filePath: 'backend/b/src/agents/byoc_hashbrown_agent.py', startLine: 34, endLine: 55 },
    ],
    prompt: 'Show me a sales summary with a chart',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 1, endLine: 78,
    extraTabs: [
      { filePath: 'frontend/app/mcp-apps/page.tsx', startLine: 1, endLine: 38 },
      { filePath: 'backend/b/mcp_apps_agent.py', startLine: 1, endLine: 63 },
    ],
    prompt: 'Use Excalidraw to draw a simple flowchart with three steps.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenerativeUI',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui',
    ideFile: 'frontend/app/open-gen-ui/page.tsx', startLine: 1, endLine: 47,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-ogui/route.ts', startLine: 1, endLine: 62 },
      { filePath: 'backend/b/open_gen_ui_agent.py', startLine: 22, endLine: 69 },
    ],
    prompt: 'Make a small quicksort visualization.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui-advanced', name: 'Generative UI - Open Generative UI (sandbox functions)', videoName: 'OpenGenerativeUIAdvanced',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui-advanced',
    ideFile: 'frontend/app/open-gen-ui-advanced/page.tsx', startLine: 1, endLine: 58,
    extraTabs: [
      { filePath: 'frontend/app/open-gen-ui-advanced/sandbox-functions.ts', startLine: 1, endLine: 69 },
      { filePath: 'backend/b/open_gen_ui_advanced_agent.py', startLine: 31, endLine: 94 },
    ],
    prompt: 'Build a small calculator that evaluates the expression on the host page.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
