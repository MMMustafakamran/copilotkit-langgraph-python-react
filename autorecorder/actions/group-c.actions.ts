/**
 * Group C page takes (shared state, HITL, agent capabilities) of docs.copilotkit.ai/langgraph-python.
 * Pages not listed here run the standard prompt-and-reply take (or a helper from ./langgraph.actions).
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { getAssistantMessageCount, sendPrompt, waitForAgentResponseCompletion } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';
import { checkpoint, mark, probeText } from '../core/timeline';
import { SELECTORS } from '../config/selectors.config';
import { runDocumentStreamAction, runKeyboardSendAction, runRenderingInAppAction } from './langgraph.actions';

const lastReply = (page: Page) => () => probeText(page.locator(SELECTORS.assistantMessage).last());

/**
 * Prompt, wait for a button the agent's run puts on screen (a time slot, an approval button), click it
 * the way a person would, then wait for the agent's follow-up reply.
 */
function promptThenClick(button: RegExp, what: string, timeoutMs = 180_000): PageActionHandler {
  return async (page, config, _root, ctx) => {
    await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
    mark('action');
    const target = page.getByRole('button', { name: button }).first();
    const shown = await target.waitFor({ state: 'visible', timeout: timeoutMs }).then(() => true).catch(() => false);
    void checkpoint('ui', `${what} visible`, () => probeText(target));
    if (!shown) {
      ctx.fail(`The ${what} never appeared after the prompt.`);
      return;
    }
    await sleep(2500);
    const before = await getAssistantMessageCount(page);
    mark('click', what);
    await glideClick(page, target);
    const ok = await waitForAgentResponseCompletion(page, 2500, before).then(() => true).catch(() => false);
    void checkpoint('reply', `agent reply after clicking the ${what}`, lastReply(page));
    if (!ok) ctx.fail(`No agent reply after clicking the ${what}.`);
    await sleep(2500);
  };
}

const SLOT = /^(Tomorrow 10:00 AM|Tomorrow 2:00 PM|Monday 9:00 AM|Monday 3:30 PM)$/;

export const GROUP_C_ACTIONS: Record<string, PageActionHandler> = {
  'rendering-in-app': runRenderingInAppAction, // harness copy with agent="sample_agent"
  'state-streaming': runDocumentStreamAction, // the document fills in the left pane, not the chat
  'human-in-the-loop': promptThenClick(SLOT, 'time slot in the book_call card'),
  'use-interrupt': promptThenClick(SLOT, 'time slot in the interrupt picker'),
  'headless-interrupts': promptThenClick(SLOT, 'time slot in the app-surface picker'),
  'governed-actions': promptThenClick(/^Approve and run$/, '"Approve and run" button'),
  'agent-app-context-graph': runKeyboardSendAction,
  'agent-app-context-prebuilt': runKeyboardSendAction,
  guardrails: runKeyboardSendAction,
};
