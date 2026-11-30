/**
 * One entry per tested doc page of https://docs.copilotkit.ai/langgraph-python, in the order
 * the clips are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The quickstart (LangSmith and FastAPI tabs) is defined here; the other pages live in pages-a.ts,
 * pages-b.ts, pages-b2.ts and pages-c.ts.
 *
 * Every demo route is served from the root of the app (demoSuffix is ''), because this harness
 * puts each doc page on its own route rather than a `/demo-chat` sub-page.
 *
 * Not registered: Intelligence, Backend and Deploy pages (out of scope).
 */
import { definePages } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_B2 } from './pages-b2';
import { PAGES_C } from './pages-c';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: 'Quickstart (LangSmith tab)', videoName: 'Quickstart',
    docPath: 'quickstart', route: '',
    ideFile: 'backend/a/main.py', startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: 'backend/a/langgraph.json', startLine: 1, endLine: 14 },
      { filePath: 'frontend/app/api/copilotkit/[[...slug]]/route.ts', startLine: 1, endLine: 44 },
      { filePath: 'frontend/app/providers.tsx', startLine: 1, endLine: 11 },
      { filePath: 'frontend/app/layout.tsx', startLine: 1, endLine: 19 },
      { filePath: 'frontend/app/page.tsx', startLine: 1, endLine: 13 },
    ],
    prompt: 'Can you tell me a joke?',
  },
  {
    id: 'quickstart-fastapi', name: 'Quickstart (FastAPI tab)', videoName: 'QuickstartFastAPI',
    docPath: 'quickstart', route: 'quickstart-fastapi',
    ideFile: 'backend/main.py', startLine: 1, endLine: 58,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-fastapi/[[...slug]]/route.ts', startLine: 1, endLine: 38 },
      { filePath: 'frontend/app/quickstart-fastapi/page.tsx', startLine: 1, endLine: 19 },
    ],
    prompt: 'Can you help me understand AI?',
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_B2,
  ...PAGES_C,
]);
