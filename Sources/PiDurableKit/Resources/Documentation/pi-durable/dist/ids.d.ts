import type { Id, Seq } from "./types.ts";
/** Apply an erased ID brand at a trusted numeric allocation or decoding boundary. */
export declare function idFromNumber<I extends Id<string>>(value: number): I;
/** Apply the erased commit-sequence brand at a trusted storage boundary. */
export declare function seqFromNumber(value: number): Seq;
/** An identity string, by what it names. */
export type Identity = "Task kind" | "Request ID" | "Document kind" | "Document key";
/**
 * Why `value` cannot be the identity `what`, or `undefined` when it can. Backends keep identities as plain text: a lone
 * surrogate becomes U+FFFD in some SQLite bindings and Chord's store refuses NUL. An empty request ID or document key
 * would match Chord's `""` for an absent one.
 */
export declare function identityProblem(what: Identity, value: string): string | undefined;
/** Throws a `TypeError` for an identity `identityProblem` refuses, where it enters Durable. */
export declare function checkIdentity(what: Identity, value: string): void;
