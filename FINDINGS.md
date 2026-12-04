# Findings: CopilotKit docs, LangGraph (Python) + React

Open doc defects for https://docs.copilotkit.ai/langgraph-python (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.2, `@copilotkit/runtime` 1.90.2, `@ag-ui/client` 1.0.2 as the doc pins it (1.0.5 nested under `@copilotkit/*`), Next.js 16.4.5, React 19.3.0 · `langgraph` 1.2.24, `langgraph-cli` 0.4.44 (`langgraph-api` 0.19.1), `langchain` 1.5.2, `langchain-openai` 1.8.5, `copilotkit` 0.1.97, `ag-ui-langgraph` 0.1.0, `deepagents` 0.7.43 · Node 26.7.0, npm 11, Python 3.13 (uv) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

Statuses in `assignment.json` marked `"probed": false` are not yet confirmed by a probe run.

### [Configurable](https://docs.copilotkit.ai/langgraph-python/configurable)

**#29** No runnable setup: the page gives Python fragments only and no frontend code.
- **Doc:** `def build_agent(tenant_id: str) -> LangGraphAGUIAgent: return LangGraphAGUIAgent(name="sample_agent", ..., graph=graph, config={"configurable": {"tenant_id": tenant_id}, ...})` and `async def agent_node(state: AgentState, config: RunnableConfig): tenant_id = config["configurable"]["tenant_id"]`.
- **Result:** `graph` and `AgentState` are never defined, nothing mounts `build_agent` on an endpoint or says where `tenant_id` comes from per request (that part is on the Authentication page, Backend section), and there is no frontend step; a reader has to guess the rest.

### [Theming](https://docs.copilotkit.ai/langgraph-python/generative-ui/components/theming)

**#33** The theme does not reach the rendered components.
- **Doc:** "Every color, radius, shadow, and font of the standard components is a CSS variable. Set the variables with the theme option" (`"--a2ui-color-accent": "#d97706"`, `"--a2ui-font-family": "Inter, sans-serif"`).
- **Result:** the components render with their default accent color and font; the theme is not applied.

### [Open Generative UI](https://docs.copilotkit.ai/langgraph-python/generative-ui/open-generative-ui) (⚠️)

**#34** The generated UI streams in, but runs can end with the error "Runner connection dropped".
- **Doc:** "Let agents generate fully interactive HTML/CSS/JS UIs that stream live into the chat."

### [A2UI](https://docs.copilotkit.ai/langgraph-python/generative-ui/a2ui)

**#35** No A2UI surface renders after the agent run. New break on 2026-12-03.
- **Doc:** The agent's A2UI surface (the page's flight-card demo) renders in the chat.
- **Result:** the agent run finishes but no A2UI surface appears in the chat. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/langgraph-python/generative-ui/a2ui/dynamic-schema)

**#36** No A2UI surface renders after the agent run. New break on 2026-12-03.
- **Doc:** The agent generates the A2UI schema at runtime and the surface renders in the chat.
- **Result:** the agent run finishes but no surface appears. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

### [Fixed Schema A2UI](https://docs.copilotkit.ai/langgraph-python/generative-ui/a2ui/fixed-schema)

**#37** The flight card renders without its data (no airports). New break on 2026-12-03.
- **Doc:** The fixed-schema flight card is filled from the agent's data model.
- **Result:** the card shell renders ("Flight Details", "Book flight") but the bound data (SFO, JFK) is missing. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

### [A2UI Styling](https://docs.copilotkit.ai/langgraph-python/generative-ui/a2ui/styling)

**#38** The styled flight card renders without its data (no airports). New break on 2026-12-03.
- **Doc:** The styled flight card shows the agent's flight data.
- **Result:** the card shell renders but the bound data (SFO, JFK) is missing. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

### [A2UI Advanced](https://docs.copilotkit.ai/langgraph-python/generative-ui/a2ui/advanced)

**#39** No A2UI surface renders, and Book flight never reaches onAction. New break on 2026-12-03.
- **Doc:** Progress updates stream into the surface, and actions are intercepted with onAction.
- **Result:** no surface renders after the run; on the actions example, clicking Book flight never reaches the onAction handler. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

### [State and actions](https://docs.copilotkit.ai/langgraph-python/generative-ui/components/state-and-actions)

**#40** Nothing renders: no renderer is registered for the render_ui tool. New break on 2026-12-03.
- **Doc:** Components bound to state with actions render in the chat (shopUI / Cart).
- **Result:** the agent calls render_ui and the browser console says no renderer is registered for it, so nothing renders. Fails in the filming take and in both probe runs; the doc did not change. Broke with CopilotKit 1.91.0 (✅ on 1.90.2; lockfile rerun not possible yet, the committed lockfile is out of sync).

## Minor notes

- **#1** Quickstart (LangSmith tab, Python): the start step runs `npx @langchain/langgraph-cli dev --port 8123 --no-browser`, which prints "Launching Python server from @langchain/langgraph-cli is experimental. Please use the `langgraph-cli` package from PyPi instead."; the Python `langgraph-cli[inmem]` install is never named. The harness runs the Python CLI's `langgraph dev`.
- **#2** `CopilotKitProvider`'s `Date.now()` triggers the Next.js unstable-value issue on every route (badge hidden, `devIndicators: false`).
- **#3** Reasoning / Reasoning Messages: the Code-tab `reasoning_agent.py` imports `deepagents` (no install step) and `src.agents._header_forwarding_middleware` (never shown).
- **#4** Sub-agents: `subagents.py` imports `src.agents._header_forwarding_middleware`, never shown (`ModuleNotFoundError: No module named 'src'`); a no-op stand-in runs it.
- **#5** CopilotSidebar / CopilotPopup: the Code-tab `main.py` imports `_shared.cvdiag_bootstrap` and the demos import `./main-content` / `./suggestions-mount`, none shown.
- **#6** Open, close, and feedback: `analytics` is undefined in the feedback snippet.
- **#7** Programmatic Control: the page never says where to mount `AgentTrigger` or which `agentId` to pass.
- **#8** Markdown Rendering: the `.my-link` / `.my-heading` styles are never defined.
- **#9** Multimodal Attachments: `agentId="my-agent"` is never registered by any step.
- **#10** Voice: `./voice-chat` is never shown, and the mic button needs `OPENAI_TRANSCRIPTION_API_KEY`.
- **#11** Threads Drawer: the provider has no `agentId`, so it asks for a `default` agent the quickstart never registers.
- **#12** Headless Threads: `agent` and `verifyAppSession` are never defined; `server.ts` registers `default` while the quickstart uses `sample_agent`.
- **#13** Slots / Headless UI / Components as Tools / Tool Call Rendering: demo helpers (`slot-marker`, `suggestions`, `pie-chart`, `stock-card`, `d20-card`, catch-all renderers, `_shared/parse-json-result`, chat parts) are imported but never shown.
- **#14** Open Generative UI: `VISUALIZATION_DESIGN_SKILL` (`./design-skill`) is used but never defined.
- **#15** Components and surfaces / Markdown mode: for a LangGraph Python agent the page only says "add CopilotKitMiddleware"; no agent code is given (the Frontend Tools agent is used).
- **#16** Surfaces (⚠️): `Product` / `ProductRow`, the catalog components the surface renders, are never defined; they have to be written by hand.
- **#32** State and actions: `Cart` is never defined and `shopUI` is split over several blocks.
- **#17** Adopt from A2UI: the `Airport` and `Arrow` renderers are never shown.
- **#18** Dynamic Schema A2UI: `page.tsx` points at `/api/copilotkit-declarative-gen-ui`, a route the page never shows (the Code tab's route is an `/api/copilotkit` one); `chat.tsx` and `_components` are not shown.
- **#19** Fixed Schema A2UI: the runtime snippet uses an undefined `agent`; `chat.tsx` and the Card / Badge / Button / Separator components are left to the reader.
- **#20** A2UI Advanced: the progress snippet has no catalog or `a2ui` runtime block, so on its own nothing renders.
- **#21** Shared State: only the `create_agent(...)` call is shown; `set_notes`, `PreferencesInjectorMiddleware`, `AgentState` and the imports are not defined on any page.
- **#22** Render agent state in your app: `useAgent()` with no id and the provider default to the `default` agent; the quickstart registers `sample_agent` (`agent="sample_agent"` on the provider fixes it).
- **#23** Pausing the Agent for Input / Headless Interrupts: `page.tsx` imports `./suggestions`, `../_shared/interrupt-fallback-slots` and `_components` that are never shown.
- **#24** Governed Action Approval UI: no agent, provider or page is given; `deliver_email` is left to the reader.
- **#25** WebMCP: `searchOrders` is called but never defined, and the quickstart's agent never binds frontend tools, so the tool is only called with a tool-aware agent (the Frontend Tools page's `CopilotKitMiddleware` agent). Since 2026-12-04 the "Keep one tool private" snippet (`DeleteOrder.tsx`) also calls an undefined `deleteOrder` and has no `"use client"`, and the `defaultWebMCPTools` `layout.tsx` snippet has no import.
- **#26** Readables ("Custom graph"): `class AgentState(CopilotKitState):` has only a comment as its body (`IndentationError` as published) and no graph is built around `chat_node`.
- **#27** Guardrails & DLP: `tools=[...]` raises `ValueError` as published; `screen_input`, `redact_sensitive`, `tool_call_allowed` are left to the reader.
- **#28** Subgraphs: the page's only snippet is one `useAgent` call; its Demo/Code view shows the Sub-agents demo, not a subgraph example.

## Build-only

- **#30** Quickstart: "Version `1.0.2` matches the one `@copilotkit/runtime` uses" is stale; the runtime uses `@ag-ui/client` 1.0.5, so `HttpAgent` / `LangGraphAgent` fail `tsc` against `AbstractAgent` (`_threadId` missing) in every runtime route.
- **#31** A2UI pages: `@copilotkit/a2ui-renderer` is typed against zod 3 while the doc's `npm install ... zod` installs zod 4 (`tsc` errors in the catalog definitions).
