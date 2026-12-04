import { type ImageLimits, type PreparedImage } from "../tools/image-processor.ts";
/** A width and height in pixels. */
export type ImageSize = {
    readonly width: number;
    readonly height: number;
};
/** A processor's upright image, starting at the fitted size, encoded at the sizes `encodeToFit` asks for. */
export type ImageEncoder = {
    /** Scales the image down to `size`, smaller than its current one, for the next encodings. */
    shrink(size: ImageSize): void;
    /** The image as PNG, read before the next call; `undefined` when it cannot be encoded. */
    png(): Uint8Array | undefined;
    /** The image as JPEG at `quality`, as `png()` returns it. */
    jpeg(quality: number): Uint8Array | undefined;
};
/**
 * Whether an image may go back as it is, its size aside: a type providers take inline that its bytes are (an image
 * declared as another type goes back re-encoded, never under the wrong type), already upright (EXIF `orientation` 1),
 * and its base64 within the byte limit.
 */
export declare function mayReturnAsIs(bytes: Uint8Array, mimeType: string, orientation: number, limits: ImageLimits): boolean;
/** Whether `size` is within the limits' width and height. */
export declare function withinLimits(size: ImageSize, limits: ImageLimits): boolean;
/** The largest size within the limits' width and height with `size`'s aspect, never larger, at least 1x1. */
export declare function fittedSize(size: ImageSize, limits: ImageLimits): ImageSize;
/**
 * `encoder`'s image, upright at `from` before resizing, as the first encoding whose base64 fits `maxBytes`: at
 * `first`, the encoder's starting size, then 3/4 smaller each round, down to 1x1; `undefined` when not even that fits.
 * `resized` is set when the size changed, `convertedFrom` when the format differs from `mimeType`, the source's
 * declared type.
 */
export declare function encodeToFit(encoder: ImageEncoder, from: ImageSize, first: ImageSize, mimeType: string, maxBytes: number): PreparedImage | undefined;
