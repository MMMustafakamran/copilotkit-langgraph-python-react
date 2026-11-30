/**
 * Page actions for group B1 (generative UI: tool-based, tool rendering, state rendering, JSON Render,
 * Hashbrown, MCP Apps, Open Generative UI). Merged into ACTION_MAP in index.ts.
 * Pages not listed here run the standard prompt-and-reply take.
 */
import { type PageActionHandler } from '../core/types';
import {
  runDocumentStreamAction,
  runKeyboardSendAction,
  runOpenGenUiAction,
  runPromptOrError,
} from './langgraph.actions';

export const GROUP_B_ACTIONS: Record<string, PageActionHandler> = {
  // The chart / tool card can land before (or instead of) assistant text: take the reply or the error.
  'tool-based': runPromptOrError,
  'mcp-apps': runPromptOrError,
  // Answers are rendered UI (dashboard spec / hashbrown envelope), not plain assistant text.
  'json-render': runKeyboardSendAction,
  hashbrown: runKeyboardSendAction,
  // Streams into the Document pane, not the chat.
  'state-rendering': runDocumentStreamAction,
  // Agent-authored UI in a sandboxed iframe; waits for the whole run.
  'open-generative-ui': runOpenGenUiAction,
  'open-generative-ui-advanced': runOpenGenUiAction,
};
