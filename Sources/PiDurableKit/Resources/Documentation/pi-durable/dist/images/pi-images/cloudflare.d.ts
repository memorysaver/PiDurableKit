import type { ImageProcessor } from "../../tools/image-processor.ts";
/**
 * `createPiImages()` for Cloudflare Workers and Durable Objects, built with Wrangler. The instance goes at the next
 * macrotask after the last image (`idleMs: 0`): Durable arms no timer that only frees memory in Workers, where a
 * pending one keeps a Durable Object from hibernating; a 0 ms timer fires at once.
 */
export declare function createCloudflarePiImages(): ImageProcessor;
