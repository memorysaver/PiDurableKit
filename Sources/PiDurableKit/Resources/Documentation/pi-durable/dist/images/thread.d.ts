import type { ImageLimits, ImageProcessor, PreparedImage } from "../tools/image-processor.ts";
/** One request: the image to prepare, and its ID for the reply. */
export type PrepareRequest = {
    readonly id: number;
    readonly bytes: Uint8Array;
    readonly mimeType: string;
    readonly limits: ImageLimits;
};
/** The reply to a request: its result, or why it failed. */
export type PrepareReply = {
    readonly kind: "prepared";
    readonly id: number;
    readonly result: PreparedImage | undefined;
} | {
    readonly kind: "failed";
    readonly id: number;
    readonly error: string;
};
/**
 * A processor that prepares images in a worker thread running `file` (which calls `serveImages`), started on the first
 * image and kept alive only while it prepares one; it exits `idleMs` after its last image, and the next starts a new
 * one. Where no thread can start, it prepares them with `inProcess()` on the calling thread from then on.
 */
export declare function threadedImages(file: URL, idleMs: number, inProcess: () => Promise<ImageProcessor>): ImageProcessor;
/** Answers the requests of the thread's parent with `images`: the body of a worker file `threadedImages` starts. */
export declare function serveImages(images: ImageProcessor): void;
