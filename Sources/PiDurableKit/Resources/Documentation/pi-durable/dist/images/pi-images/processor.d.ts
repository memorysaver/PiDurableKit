import { type ImageLimits, type ImageProcessor, type PreparedImage } from "../../tools/image-processor.ts";
/**
 * How long a processor keeps its instance after the last image: `idle`, `ms` after it (the next image opens a new
 * one); `thread`, as long as the worker thread it runs in lives, whose host's idle exit is then the one clock. Either
 * way a failed image drops it.
 */
export type InstanceLifetime = {
    readonly kind: "idle";
    readonly ms: number;
} | {
    readonly kind: "thread";
};
/** How long an idle lifetime keeps the instance after the last image unless told otherwise: a burst's gaps. */
export declare const DEFAULT_IDLE_MS = 1000;
/** The pi-images processor: one job (instance) per burst of images, as `createPiImages` describes. */
export declare class PiImages implements ImageProcessor {
    #private;
    constructor(module: WebAssembly.Module | Promise<WebAssembly.Module>, lifetime: InstanceLifetime, onDropped?: () => void);
    prepare(bytes: Uint8Array, mimeType: string, limits: ImageLimits): Promise<PreparedImage | undefined>;
}
