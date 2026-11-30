/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * LangGraph (Python) + React. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import { GROUP_A_ACTIONS } from './group-a.actions';
import { GROUP_B_ACTIONS } from './group-b.actions';
import { GROUP_B2_ACTIONS } from './group-b2.actions';
import { GROUP_C_ACTIONS } from './group-c.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  ...GROUP_A_ACTIONS, // chat, look and feel, threads, frontend tools
  ...GROUP_B_ACTIONS, // controlled + open-ended generative UI
  ...GROUP_B2_ACTIONS, // components and surfaces, A2UI
  ...GROUP_C_ACTIONS, // shared state, HITL, agent capabilities
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
