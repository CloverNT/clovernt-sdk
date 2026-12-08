/**
 * Thrown when a plugin imports `@clovernt/sdk` outside the CloverNT runtime.
 */
export declare function missingRuntimeBinding(name: string): Error;
/**
 * Creates a method-binding proxy over a lazily resolved runtime object so ES module imports stay live even before the
 * target runtime sub-object is attached.
 */
export declare function lazySubProxy<T extends object>(select: () => T | undefined): T;
