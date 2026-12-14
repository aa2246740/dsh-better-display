import type { ChatNodeOwnerProps } from '@deepseek-ai/dsh-client-ui-chat/client';
import type { BlockRenderProps } from './types.js';
/**
 * Owner share for a mirrored `conversation.chat.node` renderer.
 *
 * Harness 0.2.1 requires `fileMentions` on `ChatNodeOwnerProps`. 0.2.2 moved
 * that function into the official assistant-step registration's inject, and
 * the slot renderer spreads owner props after injected props, so an owner key
 * would shadow that inject. The Reader does not mirror the official
 * assistant-step (priority 0). The nodes it does mount — user, steering, and
 * a lower-priority assistant replacement — do not receive that inject from
 * the host. Restoring the owner prop keeps a 0.2.1 renderer from throwing,
 * and the optional second argument is forwarded so a 0.2.2 context menu still
 * reaches `forClosing`.
 *
 * 0.3 `openView` accepts only `{ kind: 'tool-call' | 'request' }` and ignores
 * a string. `inspectCall` exists on 0.2.1, 0.2.2, and 0.3. The string
 * `openView('trajectory', id)` remains the fallback for a host that has not
 * published `inspectCall`. `inspectRequest` is required on 0.3 and absent on 0.2.
 */
export declare function chatNodeOwner(render: Pick<BlockRenderProps, 'cwd' | 'openFile' | 'forkAt'>, official: Pick<NonNullable<BlockRenderProps['official']>, 'openView' | 'inspectCall' | 'inspectRequest' | 'officialImageLoader' | 'officialFileMentions'>): ChatNodeOwnerProps;
//# sourceMappingURL=chat-node-owner.d.ts.map