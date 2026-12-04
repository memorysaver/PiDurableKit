import type { ImageProcessor } from "../../tools/image-processor.ts";
import { type InstanceLifetime } from "./processor.ts";
/**
 * A processor on the installed package's wasm, keeping its instance for `lifetime` (`onDropped` as `createPiImages`
 * takes it), loaded on its first image.
 */
export declare function installedPiImages(lifetime: InstanceLifetime, onDropped?: () => void): ImageProcessor;
