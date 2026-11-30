export declare const WireFlags: {
    readonly None: 0;
    readonly ErrorFrame: 1;
    readonly TupleArgs: 2;
};
export declare const WireErrorCode: {
    readonly TypeMismatch: 1;
    readonly IntegerOverflow: 2;
    readonly ArityMismatch: 3;
    readonly InvalidEnumValue: 4;
    readonly NullNotAllowed: 5;
    readonly MissingField: 6;
    readonly ObjectRevoked: 7;
    readonly ReadonlyViolation: 8;
    readonly CrossThreadSyncCallForbidden: 9;
    readonly PromiseReturnedToSyncCaller: 10;
    readonly CyclicReference: 11;
    readonly UnsupportedType: 12;
    readonly MemberNotFound: 13;
    readonly ExecutionFailed: 14;
    readonly BorrowExpired: 15;
    readonly InvalidArgument: 16;
    readonly PluginUnloading: 17;
    readonly PermissionDenied: 18;
    readonly BufferDetached: 19;
    readonly WireCorrupted: 20;
    readonly SchemaMismatch: 21;
    readonly StreamClosed: 22;
    readonly StreamFull: 23;
    readonly EndpointNotFound: 24;
    readonly EndpointAlreadyExists: 25;
};
export declare function fnv1a64(signature: string): bigint;
export declare class WireError extends Error {
    readonly code: number;
    readonly category: number;
    constructor(code: number, message: string, category?: number);
}
export declare class WireWriter {
    private buf;
    private view;
    private pos;
    constructor(initialCapacity?: number);
    get length(): number;
    writeHeader(flags: number, schemaHash: bigint): void;
    writeU8(v: number): void;
    writeI8(v: number): void;
    writeI16(v: number): void;
    writeU16(v: number): void;
    writeI32(v: number): void;
    writeU32(v: number): void;
    writeI64(v: bigint | number): void;
    writeU64(v: bigint | number): void;
    writeF32(v: number): void;
    writeF64(v: number): void;
    writeVarUint(value: number): void;
    writeRawBytes(bytes: Uint8Array): void;
    writeString(str: string): void;
    finish(): Uint8Array;
    private ensure;
}
export declare class WireReader {
    private readonly buf;
    private readonly view;
    private pos;
    constructor(frame: Uint8Array);
    get remaining(): number;
    readHeader(): {
        flags: number;
        schemaHash: bigint;
    };
    readU8(): number;
    readI8(): number;
    readI16(): number;
    readU16(): number;
    readI32(): number;
    readU32(): number;
    readI64(): bigint;
    readU64(): bigint;
    readF32(): number;
    readF64(): number;
    readVarUint(): number;
    readRawBytes(length: number): Uint8Array;
    readString(): string;
    private requireBytes;
}
export interface WireSchema<T> {
    readonly signature: string;
    readonly hash: bigint;
    readonly optionalInner?: WireSchema<any>;
    encodeBody: (writer: WireWriter, value: T) => void;
    decodeBody: (reader: WireReader) => T;
}
export type InferWire<S> = S extends WireSchema<infer T> ? T : never;
type OptionalFieldKeys<Shape extends Record<string, WireSchema<any>>> = {
    [K in keyof Shape]: Shape[K] extends {
        readonly optionalInner: WireSchema<any>;
    } ? K : never;
}[keyof Shape];
type RequiredFieldKeys<Shape extends Record<string, WireSchema<any>>> = Exclude<keyof Shape, OptionalFieldKeys<Shape>>;
export type InferStruct<Shape extends Record<string, WireSchema<any>>> = {
    [K in RequiredFieldKeys<Shape>]: InferWire<Shape[K]>;
} & {
    [K in OptionalFieldKeys<Shape>]?: InferWire<Shape[K]>;
};
export interface WireVariantValue<Alts extends readonly WireSchema<any>[]> {
    readonly index: number;
    readonly value: InferWire<Alts[number]>;
}
export declare const Wire: Readonly<{
    void: WireSchema<void>;
    bool: WireSchema<boolean>;
    i8: WireSchema<number>;
    u8: WireSchema<number>;
    i16: WireSchema<number>;
    u16: WireSchema<number>;
    i32: WireSchema<number>;
    u32: WireSchema<number>;
    i64: WireSchema<bigint>;
    u64: WireSchema<bigint>;
    f32: WireSchema<number>;
    f64: WireSchema<number>;
    str: WireSchema<string>;
    bytes: WireSchema<Uint8Array<ArrayBufferLike>>;
    u8Array: WireSchema<Uint8Array<ArrayBuffer>>;
    i8Array: WireSchema<Int8Array<ArrayBuffer>>;
    i16Array: WireSchema<Int16Array<ArrayBuffer>>;
    u16Array: WireSchema<Uint16Array<ArrayBuffer>>;
    i32Array: WireSchema<Int32Array<ArrayBuffer>>;
    u32Array: WireSchema<Uint32Array<ArrayBuffer>>;
    i64Array: WireSchema<BigInt64Array<ArrayBuffer>>;
    u64Array: WireSchema<BigUint64Array<ArrayBuffer>>;
    f32Array: WireSchema<Float32Array<ArrayBuffer>>;
    f64Array: WireSchema<Float64Array<ArrayBuffer>>;
    optional<T>(inner: WireSchema<T>): WireSchema<T | undefined | null>;
    vector<T>(elem: WireSchema<T>): WireSchema<T[]>;
    fixedArray<T>(elem: WireSchema<T>, length: number): WireSchema<T[]>;
    map<V>(val: WireSchema<V>): WireSchema<Record<string, V>>;
    tuple<Elems extends readonly WireSchema<any>[]>(...elems: Elems): WireSchema<{ [K in keyof Elems]: InferWire<Elems[K]>; }>;
    variant<Alts extends readonly [WireSchema<any>, ...WireSchema<any>[]]>(...alts: Alts): WireSchema<WireVariantValue<Alts>>;
    struct<Shape extends Record<string, WireSchema<any>>>(shape: Shape): WireSchema<InferStruct<Shape>>;
}>;
export declare function encodeWire<T>(schema: WireSchema<T>, value: T): Uint8Array;
export declare function encodeWireVoid(): Uint8Array;
export declare function encodeWireError(code: number, message: string, category?: number): Uint8Array;
export declare function encodeWireArgs<A extends unknown[]>(schemas: {
    readonly [K in keyof A]: WireSchema<A[K]>;
}, ...args: A): Uint8Array;
export declare function decodeWireArgs<A extends unknown[]>(schemas: {
    readonly [K in keyof A]: WireSchema<A[K]>;
}, frame: Uint8Array): A;
export declare function decodeWire<T>(schema: WireSchema<T>, frame: Uint8Array): T;
export {};
