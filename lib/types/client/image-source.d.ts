/**
 * Durable-image byte reads across Harness 0.2.1 (rc.1-rc.5) and 0.2.2.
 *
 * 0.2.1 took the opaque attachment id (`readAttachment(attachmentId)`); 0.2.2
 * takes the complete reference (`readAttachment(attachment)`) so the Host can
 * verify every field of it. The plugin runs on both, and the wrong form fails
 * at the wire boundary, which surfaced as "image failed to load" in the
 * Reader's tool results. Try the form this build prefers, fall back to the
 * other, and remember whichever form the running Host actually accepted. A
 * Host reconnect forgets that memory ({@link resetAttachmentForm}), and when
 * both forms fail the error names a plugin/Host version mismatch first, since
 * that is the usual cause of a durable image that never loads.
 *
 * @module
 */
/** Structural face of one resolved image, independent of Harness version. */
export interface ResolvedImage {
    /** Decoded bytes, exactly as the Host returned them. */
    data: Uint8Array;
    /** Media type of those bytes. */
    mediaType: string;
}
/** Attachment reference fields this module reads; the rest pass through untouched. */
export interface AttachmentRefLike {
    attachmentId: string;
    mediaType?: string;
    width?: number;
    height?: number;
    bytes?: number;
    name?: string;
}
/** One `readAttachment` receipt, structurally (the value is version-specific). */
export interface AttachmentReceipt {
    ok: boolean;
    error?: {
        code?: string;
        message?: string;
    };
    value?: {
        attachment?: {
            mediaType?: string;
        };
        data: Uint8Array;
    };
}
/** The one method this module needs from a Session. */
export interface AttachmentReader {
    readAttachment: (argument: unknown) => Promise<AttachmentReceipt>;
}
/** The two call shapes a Harness Client may expose. */
type Form = 'reference' | 'id';
/** Forget the learned form: tests, or a Host reconnect (connection/reset) that swapped versions. */
export declare function resetAttachmentForm(): void;
/**
 * Bind a session lookup to an image loader. The returned function is async so
 * a closed session rejects the promise. A synchronous throw inside ImageBlock's
 * effect would hit the block boundary, skip the image retry state, and leave
 * the 20s timer set.
 * @param session - returns the live session, or throws when that session is gone.
 * @returns the loader the Reader passes to image blocks.
 */
export declare function sessionImageLoader(session: () => AttachmentReader): (attachment: AttachmentRefLike) => Promise<ResolvedImage>;
/** Which call shape the next read tries first. */
export declare function preferredAttachmentForm(): Form;
/**
 * Read one durable image through whichever call shape this Host accepts.
 * @param reader - the Session's `readAttachment`, structurally typed.
 * @param attachment - complete image reference from the folded session log.
 * @returns decoded bytes plus the media type the Host verified.
 */
export declare function readImageAttachment(reader: AttachmentReader, attachment: AttachmentRefLike): Promise<ResolvedImage>;
/**
 * Blob for an image block. The read above already copied the Host bytes, so
 * this must not copy them again.
 * @param data - bytes from {@link readImageAttachment}.
 * @param mediaType - blob type.
 * @returns a blob of exactly those bytes.
 */
export declare function imageBlob(data: Uint8Array, mediaType: string): Blob;
export {};
//# sourceMappingURL=image-source.d.ts.map