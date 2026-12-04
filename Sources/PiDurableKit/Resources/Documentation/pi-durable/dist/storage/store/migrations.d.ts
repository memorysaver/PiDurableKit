import type { ChordStore } from "@earendil-works/chord";
import type { Context } from "@earendil-works/chord/context";
/**
 * Rewrites the address columns of `owner`'s documents that an older version laid out differently, from the Durable
 * record each keeps in `meta` (`addressOf`, what a write gives the engine): one indexed read when none is left, and no
 * commit. Rejects, rewriting nothing, when an older version kept an identity this one refuses (`identityProblem`): it
 * would name another document.
 */
export declare function applyStoreMigrations(store: ChordStore, owner: string, context: Context): Promise<void>;
