/** Framework-owned conversation `setView`, one per mounted session dock. */
const selectors = new Map<string, (view: string) => void>();

/**
 * Remember the live conversation store writer for this session.
 * The dock entry holds the framework instance; a new `create()` would not.
 * @param sessionId - Session whose shell this writer updates.
 * @param select - `actions.setView` from that instance.
 * @returns a dispose function for the dock effect.
 */
export function bindConversationView(
  sessionId: string,
  select: (view: string) => void
): () => void {
  selectors.set(sessionId, select);
  return () => {
    if (selectors.get(sessionId) === select) selectors.delete(sessionId);
  };
}

/**
 * Switch the conversation shell to a view id.
 * A click before the dock mounts does nothing.
 * @param sessionId - Session whose shell should change.
 * @param view - Registered conversation view id, such as `chat`.
 */
export function selectConversationView(sessionId: string, view: string): void {
  selectors.get(sessionId)?.(view);
}

/**
 * Call a 0.2 `openView(view, focus)` where focus is a string.
 * 0.3's `ConversationFocus` does not overlap that string, and the host ignores
 * a focus whose `kind` the target view does not accept.
 * @param openView - The view prop, either signature.
 * @param view - Conversation view id.
 * @param focus - 0.2 entity key, such as a node key or call id.
 */
export function callStringOpenView(openView: unknown, view: string, focus: string): void {
  if (typeof openView !== 'function') return;
  (openView as (view: string, focus: string) => void)(view, focus);
}
