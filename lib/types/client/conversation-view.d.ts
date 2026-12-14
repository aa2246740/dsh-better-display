/**
 * Remember the live conversation store writer for this session.
 * The dock entry holds the framework instance; a new `create()` would not.
 * @param sessionId - Session whose shell this writer updates.
 * @param select - `actions.setView` from that instance.
 * @returns a dispose function for the dock effect.
 */
export declare function bindConversationView(sessionId: string, select: (view: string) => void): () => void;
/**
 * Switch the conversation shell to a view id.
 * A click before the dock mounts does nothing.
 * @param sessionId - Session whose shell should change.
 * @param view - Registered conversation view id, such as `chat`.
 */
export declare function selectConversationView(sessionId: string, view: string): void;
/**
 * Call a 0.2 `openView(view, focus)` where focus is a string.
 * 0.3's `ConversationFocus` does not overlap that string, and the host ignores
 * a focus whose `kind` the target view does not accept.
 * @param openView - The view prop, either signature.
 * @param view - Conversation view id.
 * @param focus - 0.2 entity key, such as a node key or call id.
 */
export declare function callStringOpenView(openView: unknown, view: string, focus: string): void;
//# sourceMappingURL=conversation-view.d.ts.map