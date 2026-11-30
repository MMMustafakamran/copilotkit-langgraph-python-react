/**
 * Group A page actions (page id -> take). Pages not listed run the standard prompt-and-reply take.
 * Merged into ACTION_MAP by actions/index.ts.
 */
import { type PageActionHandler } from '../core/types';
import {
  runAgentTriggerAction,
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runThreadsDrawerAction,
  runVoiceMicAction,
  SCRIPTED,
} from './langgraph.actions';

export const GROUP_A_ACTIONS: Record<string, PageActionHandler> = {
  voice: runVoiceMicAction, // spoken through the fake mic (fakeMicWav); the mic shows only with a transcription key
  'prebuilt-components-copilot-threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'headless-ui': runKeyboardSendAction,
  'programmatic-control': runAgentTriggerAction, // clicks the page's "Run agent" button
  // The slot markers' copy badges are <button>s labelled "Input.SendButton", which the shared
  // chatSubmit selector (button:has-text("Send")) matched: the recorder clicked the badge, not send.
  slots: runKeyboardSendAction,
  // Scripted takes: agent-config (three selects, then a prompt), multimodal (attach a file, then a prompt).
  'agent-config': SCRIPTED['agent-config'],
  multimodal: SCRIPTED.multimodal,
};
