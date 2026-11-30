/**
 * Group B2 pages (Generative UI: Components and surfaces, A2UI) of docs.copilotkit.ai/langgraph-python.
 * Graphs: backend/b (LangGraph API server on 8153): genui_components (b2_components.py),
 * a2ui_dynamic (b2_a2ui_dynamic.py), a2ui_fixed (b2_a2ui_fixed.py).
 * Agent names: frontend/harness/agents-b2.ts (components pages) and the pages' own A2UI runtime routes.
 */
const LONG = { replyStartMs: 180000, replyStreamMs: 180000 };

export const PAGES_B2 = [
  {
    id: 'components', name: 'Generative UI - Components and surfaces (step 3)', videoName: 'Components',
    docPath: 'generative-ui/components', route: 'generative-ui/components',
    ideFile: 'frontend/app/generative-ui/components/providers.tsx', startLine: 1, endLine: 16,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components/page.tsx', startLine: 1, endLine: 7 },
      { filePath: 'backend/b/b2_components.py', startLine: 1, endLine: 15 },
    ],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    timeouts: LONG,
  },
  {
    id: 'components-surfaces', name: 'Generative UI - Components: Surfaces', videoName: 'ComponentsSurfaces',
    docPath: 'generative-ui/components/surfaces', route: 'generative-ui/components-sub/surfaces',
    ideFile: 'frontend/app/generative-ui/components-sub/surfaces/page.tsx', startLine: 1, endLine: 47,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42 }],
    prompt: 'Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.',
    timeouts: LONG,
  },
  {
    id: 'components-catalogs', name: 'Generative UI - Components: Catalogs', videoName: 'ComponentsCatalogs',
    docPath: 'generative-ui/components/catalogs', route: 'generative-ui/components-sub/catalogs',
    ideFile: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/catalogs/page.tsx', startLine: 1, endLine: 15 }],
    prompt: 'Show me two running shoes as product cards in a grid: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.',
    timeouts: LONG,
  },
  {
    id: 'components-standard-catalog', name: 'Generative UI - Components: Standard catalog', videoName: 'ComponentsStandardCatalog',
    docPath: 'generative-ui/components/standard-catalog', route: 'generative-ui/components-sub/standard-catalog',
    ideFile: 'frontend/app/generative-ui/components-sub/standard-catalog/page.tsx', startLine: 1, endLine: 20,
    prompt: 'Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.',
    timeouts: LONG,
  },
  {
    id: 'components-state-actions', name: 'Generative UI - Components: State and actions', videoName: 'ComponentsStateActions',
    docPath: 'generative-ui/components/state-and-actions', route: 'generative-ui/components-sub/state-and-actions',
    ideFile: 'frontend/app/generative-ui/components-sub/state-and-actions/catalog.tsx', startLine: 1, endLine: 53,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/state-and-actions/page.tsx', startLine: 1, endLine: 45 }],
    prompt: 'Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.',
    timeouts: LONG,
  },
  {
    id: 'components-theming', name: 'Generative UI - Components: Theming', videoName: 'ComponentsTheming',
    docPath: 'generative-ui/components/theming', route: 'generative-ui/components-sub/theming',
    ideFile: 'frontend/app/generative-ui/components-sub/theming/page.tsx', startLine: 1, endLine: 24,
    prompt: 'Show me a card with a title, a short description and a primary button.',
    timeouts: LONG,
  },
  {
    id: 'components-transports', name: 'Generative UI - Components: Transports', videoName: 'ComponentsTransports',
    docPath: 'generative-ui/components/transports', route: 'generative-ui/components-sub/transports',
    ideFile: 'frontend/app/generative-ui/components-sub/transports/page.tsx', startLine: 1, endLine: 14,
    prompt: 'Show me a card with a seats slider and a price label.',
    timeouts: LONG,
  },
  {
    id: 'components-markdown-mode', name: 'Generative UI - Components: Markdown mode', videoName: 'ComponentsMarkdownMode',
    docPath: 'generative-ui/components/markdown-mode', route: 'generative-ui/components-sub/markdown-mode',
    ideFile: 'frontend/app/generative-ui/components-sub/markdown-mode/page.tsx', startLine: 1, endLine: 14,
    prompt: 'Show me a card with a seats slider and a price label.',
    timeouts: LONG,
  },
  {
    id: 'components-from-a2ui', name: 'Generative UI - Components: Adopt from A2UI', videoName: 'ComponentsFromA2UI',
    docPath: 'generative-ui/components/from-a2ui', route: 'generative-ui/components-sub/from-a2ui',
    ideFile: 'frontend/app/generative-ui/components-sub/from-a2ui/page.tsx', startLine: 1, endLine: 36,
    prompt: 'Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.',
    timeouts: LONG,
  },
  {
    id: 'a2ui', name: 'Generative UI - A2UI', videoName: 'A2UI',
    docPath: 'generative-ui/a2ui', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [{ filePath: 'backend/b/b2_a2ui_dynamic.py', startLine: 25, endLine: 70 }],
    prompt: 'How are our sales reps performing against quota?',
    timeouts: LONG,
  },
  {
    id: 'a2ui-dynamic', name: 'Generative UI - A2UI Dynamic Schema', videoName: 'A2UIDynamicSchema',
    docPath: 'generative-ui/a2ui/dynamic-schema', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [
      { filePath: 'frontend/app/declarative-gen-ui/a2ui/catalog.ts', startLine: 1, endLine: 21 },
      { filePath: 'backend/b/b2_a2ui_dynamic.py', startLine: 25, endLine: 70 },
      { filePath: 'frontend/app/api/copilotkit-declarative-gen-ui/route.ts', startLine: 1, endLine: 75 },
    ],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: LONG,
  },
  {
    id: 'a2ui-fixed', name: 'Generative UI - A2UI Fixed Schema', videoName: 'A2UIFixedSchema',
    docPath: 'generative-ui/a2ui/fixed-schema', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [
      { filePath: 'backend/b/b2_a2ui_fixed.py', startLine: 12, endLine: 81 },
      { filePath: 'backend/b/a2ui_schemas/flight_schema.json', startLine: 1, endLine: 78 },
      { filePath: 'frontend/app/api/copilotkit-a2ui-fixed-schema/[[...slug]]/route.ts', startLine: 1, endLine: 31 },
    ],
    prompt: 'Find me a flight from SFO to JFK on United for $289',
    timeouts: LONG,
  },
  {
    id: 'a2ui-styling', name: 'Generative UI - A2UI Styling', videoName: 'A2UIStyling',
    docPath: 'generative-ui/a2ui/styling', route: 'a2ui-styling',
    ideFile: 'frontend/a2ui/theme.css', startLine: 1, endLine: 30,
    extraTabs: [{ filePath: 'frontend/app/a2ui-styling/layout.tsx', startLine: 1, endLine: 7 }],
    prompt: 'Find me a flight from SFO to JFK on United for $289',
    timeouts: LONG,
  },
  {
    id: 'a2ui-advanced', name: 'Generative UI - A2UI Advanced (progress renderer)', videoName: 'A2UIAdvanced',
    docPath: 'generative-ui/a2ui/advanced', route: 'a2ui-advanced',
    ideFile: 'frontend/app/a2ui-advanced/page.tsx', startLine: 1, endLine: 21,
    extraTabs: [{ filePath: 'frontend/components/a2ui-progress.tsx', startLine: 1, endLine: 12 }],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: LONG,
  },
  {
    id: 'a2ui-advanced-actions', name: 'Generative UI - A2UI Advanced (action handlers)', videoName: 'A2UIAdvancedActions',
    docPath: 'generative-ui/a2ui/advanced', route: 'a2ui-advanced/actions',
    ideFile: 'frontend/app/a2ui-advanced/actions/page.tsx', startLine: 1, endLine: 42,
    prompt: 'Find me a flight from SFO to JFK on United for $289',
    timeouts: LONG,
  },
];
