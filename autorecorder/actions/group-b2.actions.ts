/**
 * Group B2 page actions (Components and surfaces, A2UI) of docs.copilotkit.ai/langgraph-python.
 * Merged into ACTION_MAP by actions/index.ts. Generic takes live in ./langgraph.actions.
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { checkpoint } from '../core/timeline';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';
import { runA2uiDynamicAction, runGenuiAction, runKeyboardSendAction } from './langgraph.actions';

const SURFACE_SEL = '[data-generative-ui-surface], .a2ui-surface';
const surfaceText = (page: Page) =>
  page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).map((e) => (e as HTMLElement).innerText || '').join('\n'), SURFACE_SEL).catch(() => '');

/**
 * Fixed Schema A2UI: the flight card must render AND show the data the agent sent (the page: "The
 * flight card renders in the chat with the two airports, the airline, and the price"). A card whose
 * bound fields stay empty is the failure.
 */
const a2uiFixedTake: PageActionHandler = async (page, config, root, ctx) => {
  let failed = false;
  const inner = { ...ctx, fail: (m: string) => { failed = true; ctx.fail(m); } };
  await runA2uiDynamicAction(page, config, root, inner);
  if (failed) return;
  const text = await surfaceText(page);
  const want = ['SFO', 'JFK'];
  const missing = want.filter((w) => !text.includes(w));
  void checkpoint('data', 'flight card shows the bound airports (SFO, JFK)', async () => (missing.length ? null : 'SFO and JFK shown'));
  if (missing.length) ctx.fail(`The flight card rendered without its data: ${missing.join(', ')} not shown (card text: ${JSON.stringify(text.slice(0, 160))}).`);
  await sleep(2000);
};

/** Advanced, action handlers: the fixed flight card, then a click on its Book flight button. */
const a2uiActionsTake: PageActionHandler = async (page, config, root, ctx) => {
  let failed = false;
  const inner = { ...ctx, fail: (m: string) => { failed = true; ctx.fail(m); } };
  const logged: string[] = [];
  page.on('console', (m) => { if (/Booking requested/.test(m.text())) logged.push(m.text()); });
  await runA2uiDynamicAction(page, config, root, inner);
  if (failed) return;
  const book = page.locator(SURFACE_SEL).getByText('Book flight').last();
  if (!(await book.isVisible().catch(() => false))) { ctx.fail('No "Book flight" button on the rendered card.'); return; }
  await glideClick(page, book);
  await sleep(4000);
  void checkpoint('onAction', 'onAction handled book_flight in the browser (console "Booking requested")', async () => logged[0] ?? null);
  if (!logged.length) ctx.fail('Clicking Book flight did not reach the onAction interceptor (no "Booking requested" log).');
  await sleep(1500);
};

/** Keys are page ids from config/pages-b2.ts. */
export const GROUP_B2_ACTIONS: Record<string, PageActionHandler> = {
  // Components and surfaces: answers with a surface (often no assistant text): keyboard send + surface check.
  components: runKeyboardSendAction,
  'components-surfaces': runKeyboardSendAction,
  'components-catalogs': runKeyboardSendAction,
  'components-standard-catalog': runKeyboardSendAction,
  'components-theming': runKeyboardSendAction,
  'components-transports': runKeyboardSendAction,
  'components-markdown-mode': runKeyboardSendAction,
  'components-from-a2ui': runKeyboardSendAction,
  'components-state-actions': runGenuiAction,
  // A2UI (v0.9): the surface must render without A2UI render errors.
  a2ui: runA2uiDynamicAction,
  'a2ui-dynamic': runA2uiDynamicAction,
  'a2ui-advanced': runA2uiDynamicAction,
  'a2ui-fixed': a2uiFixedTake,
  'a2ui-styling': a2uiFixedTake, // themes the Fixed Schema flight card
  'a2ui-advanced-actions': a2uiActionsTake,
};
