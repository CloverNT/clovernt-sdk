'use strict';

// src/shared/wire.ts
var WIRE_MAGIC_0 = 67;
var WIRE_MAGIC_1 = 87;
var WIRE_VERSION = 1;
var WIRE_HEADER_BYTES = 12;
var WireFlags = {
  None: 0,
  ErrorFrame: 1,
  TupleArgs: 2
};
var WireErrorCode = {
  TypeMismatch: 1,
  IntegerOverflow: 2,
  ArityMismatch: 3,
  InvalidEnumValue: 4,
  NullNotAllowed: 5,
  MissingField: 6,
  ObjectRevoked: 7,
  ReadonlyViolation: 8,
  CrossThreadSyncCallForbidden: 9,
  PromiseReturnedToSyncCaller: 10,
  CyclicReference: 11,
  UnsupportedType: 12,
  MemberNotFound: 13,
  ExecutionFailed: 14,
  BorrowExpired: 15,
  InvalidArgument: 16,
  PluginUnloading: 17,
  PermissionDenied: 18,
  BufferDetached: 19,
  WireCorrupted: 20,
  SchemaMismatch: 21,
  StreamClosed: 22,
  StreamFull: 23,
  EndpointNotFound: 24,
  EndpointAlreadyExists: 25
};
var FNV_OFFSET_BASIS = 0xcbf29ce484222325n;
var FNV_PRIME = 0x100000001b3n;
var U64_MASK = 0xffffffffffffffffn;
var cachedTextEncoder = null;
var cachedTextDecoder = null;
function encodeUtf8(str) {
  if (typeof TextEncoder === "function") {
    cachedTextEncoder ??= new TextEncoder();
    return cachedTextEncoder.encode(str);
  }
  const out = [];
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    if (code >= 55296 && code <= 56319 && i + 1 < str.length) {
      const low = str.charCodeAt(i + 1);
      if (low >= 56320 && low <= 57343) {
        code = (code - 55296 << 10) + (low - 56320) + 65536;
        i++;
      }
    }
    if (code <= 127) {
      out.push(code);
    } else if (code <= 2047) {
      out.push(192 | code >> 6, 128 | code & 63);
    } else if (code <= 65535) {
      out.push(224 | code >> 12, 128 | code >> 6 & 63, 128 | code & 63);
    } else {
      out.push(
        240 | code >> 18,
        128 | code >> 12 & 63,
        128 | code >> 6 & 63,
        128 | code & 63
      );
    }
  }
  return new Uint8Array(out);
}
function decodeUtf8(bytes) {
  if (typeof TextDecoder === "function") {
    cachedTextDecoder ??= new TextDecoder("utf-8", { fatal: true });
    return cachedTextDecoder.decode(bytes);
  }
  let out = "";
  let i = 0;
  while (i < bytes.length) {
    const b0 = bytes[i++];
    if (b0 < 128) {
      out += String.fromCharCode(b0);
    } else if ((b0 & 224) === 192) {
      if (i >= bytes.length) throw new Error("truncated utf-8");
      const b1 = bytes[i++];
      if ((b1 & 192) !== 128) throw new Error("invalid utf-8");
      const cp = (b0 & 31) << 6 | b1 & 63;
      if (cp < 128) throw new Error("overlong utf-8");
      out += String.fromCharCode(cp);
    } else if ((b0 & 240) === 224) {
      if (i + 1 >= bytes.length) throw new Error("truncated utf-8");
      const b1 = bytes[i++];
      const b2 = bytes[i++];
      if ((b1 & 192) !== 128 || (b2 & 192) !== 128) throw new Error("invalid utf-8");
      const cp = (b0 & 15) << 12 | (b1 & 63) << 6 | b2 & 63;
      if (cp < 2048 || cp >= 55296 && cp <= 57343) throw new Error("invalid utf-8");
      out += String.fromCharCode(cp);
    } else if ((b0 & 248) === 240) {
      if (i + 2 >= bytes.length) throw new Error("truncated utf-8");
      const b1 = bytes[i++];
      const b2 = bytes[i++];
      const b3 = bytes[i++];
      if ((b1 & 192) !== 128 || (b2 & 192) !== 128 || (b3 & 192) !== 128) throw new Error("invalid utf-8");
      const cp = (b0 & 7) << 18 | (b1 & 63) << 12 | (b2 & 63) << 6 | b3 & 63;
      if (cp < 65536 || cp > 1114111) throw new Error("invalid utf-8");
      const adj = cp - 65536;
      out += String.fromCharCode(55296 + (adj >> 10), 56320 + (adj & 1023));
    } else {
      throw new Error("invalid utf-8");
    }
  }
  return out;
}
var IS_LITTLE_ENDIAN = (() => {
  const u16 = new Uint16Array([258]);
  return new Uint8Array(u16.buffer)[0] === 2;
})();
function fnv1a64(signature) {
  const bytes = encodeUtf8(signature);
  let hash = FNV_OFFSET_BASIS;
  for (let i = 0; i < bytes.length; i++) {
    hash ^= BigInt(bytes[i]);
    hash = hash * FNV_PRIME & U64_MASK;
  }
  return hash;
}
var WireError = class extends Error {
  code;
  category;
  constructor(code, message, category = 5) {
    super(message);
    this.name = "WireError";
    this.code = code;
    this.category = category;
  }
};
var WireWriter = class {
  buf;
  view;
  pos = 0;
  constructor(initialCapacity = 128) {
    const cap = Math.max(32, initialCapacity);
    this.buf = new Uint8Array(cap);
    this.view = new DataView(this.buf.buffer);
  }
  get length() {
    return this.pos;
  }
  writeHeader(flags, schemaHash) {
    this.ensure(WIRE_HEADER_BYTES);
    this.buf[this.pos] = WIRE_MAGIC_0;
    this.buf[this.pos + 1] = WIRE_MAGIC_1;
    this.buf[this.pos + 2] = WIRE_VERSION;
    this.buf[this.pos + 3] = flags & 255;
    this.view.setBigUint64(this.pos + 4, schemaHash & U64_MASK, true);
    this.pos += WIRE_HEADER_BYTES;
  }
  writeU8(v) {
    this.ensure(1);
    this.buf[this.pos++] = v & 255;
  }
  writeI8(v) {
    this.ensure(1);
    this.view.setInt8(this.pos, v);
    this.pos += 1;
  }
  writeI16(v) {
    this.ensure(2);
    this.view.setInt16(this.pos, v, true);
    this.pos += 2;
  }
  writeU16(v) {
    this.ensure(2);
    this.view.setUint16(this.pos, v, true);
    this.pos += 2;
  }
  writeI32(v) {
    this.ensure(4);
    this.view.setInt32(this.pos, v, true);
    this.pos += 4;
  }
  writeU32(v) {
    this.ensure(4);
    this.view.setUint32(this.pos, v >>> 0, true);
    this.pos += 4;
  }
  writeI64(v) {
    this.ensure(8);
    this.view.setBigInt64(this.pos, typeof v === "bigint" ? v : BigInt(Math.trunc(v)), true);
    this.pos += 8;
  }
  writeU64(v) {
    this.ensure(8);
    const bv = typeof v === "bigint" ? v : BigInt(Math.trunc(v));
    if (bv < 0n) {
      throw new WireError(WireErrorCode.IntegerOverflow, "u64 value cannot be negative");
    }
    this.view.setBigUint64(this.pos, bv, true);
    this.pos += 8;
  }
  writeF32(v) {
    this.ensure(4);
    this.view.setFloat32(this.pos, v, true);
    this.pos += 4;
  }
  writeF64(v) {
    this.ensure(8);
    this.view.setFloat64(this.pos, v, true);
    this.pos += 8;
  }
  writeVarUint(value) {
    if (!Number.isInteger(value) || value < 0) {
      throw new WireError(WireErrorCode.InvalidArgument, `invalid varuint length: ${String(value)}`);
    }
    this.ensure(10);
    let v = value;
    while (v >= 128) {
      this.buf[this.pos++] = v & 127 | 128;
      v = Math.floor(v / 128);
    }
    this.buf[this.pos++] = v & 127;
  }
  writeRawBytes(bytes) {
    if (bytes.byteLength === 0) {
      return;
    }
    this.ensure(bytes.byteLength);
    this.buf.set(bytes, this.pos);
    this.pos += bytes.byteLength;
  }
  writeString(str) {
    const encoded = encodeUtf8(str);
    this.writeVarUint(encoded.byteLength);
    this.writeRawBytes(encoded);
  }
  finish() {
    return this.buf.subarray(0, this.pos);
  }
  ensure(extra) {
    const needed = this.pos + extra;
    if (needed <= this.buf.length) {
      return;
    }
    let nextCap = this.buf.length * 2;
    while (nextCap < needed) {
      nextCap *= 2;
    }
    const next = new Uint8Array(nextCap);
    next.set(this.buf.subarray(0, this.pos));
    this.buf = next;
    this.view = new DataView(next.buffer);
  }
};
var WireReader = class {
  buf;
  view;
  pos = 0;
  constructor(frame) {
    this.buf = frame;
    this.view = new DataView(frame.buffer, frame.byteOffset, frame.byteLength);
  }
  get remaining() {
    return this.buf.byteLength - this.pos;
  }
  readHeader() {
    this.requireBytes(WIRE_HEADER_BYTES);
    if (this.buf[this.pos] !== WIRE_MAGIC_0 || this.buf[this.pos + 1] !== WIRE_MAGIC_1) {
      throw new WireError(WireErrorCode.WireCorrupted, "invalid CloverWire magic header");
    }
    const ver = this.buf[this.pos + 2];
    if (ver !== WIRE_VERSION) {
      throw new WireError(WireErrorCode.WireCorrupted, `unsupported CloverWire version ${ver}`);
    }
    const flags = this.buf[this.pos + 3];
    const schemaHash = this.view.getBigUint64(this.pos + 4, true);
    this.pos += WIRE_HEADER_BYTES;
    return { flags, schemaHash };
  }
  readU8() {
    this.requireBytes(1);
    return this.buf[this.pos++];
  }
  readI8() {
    this.requireBytes(1);
    const v = this.view.getInt8(this.pos);
    this.pos += 1;
    return v;
  }
  readI16() {
    this.requireBytes(2);
    const v = this.view.getInt16(this.pos, true);
    this.pos += 2;
    return v;
  }
  readU16() {
    this.requireBytes(2);
    const v = this.view.getUint16(this.pos, true);
    this.pos += 2;
    return v;
  }
  readI32() {
    this.requireBytes(4);
    const v = this.view.getInt32(this.pos, true);
    this.pos += 4;
    return v;
  }
  readU32() {
    this.requireBytes(4);
    const v = this.view.getUint32(this.pos, true);
    this.pos += 4;
    return v;
  }
  readI64() {
    this.requireBytes(8);
    const v = this.view.getBigInt64(this.pos, true);
    this.pos += 8;
    return v;
  }
  readU64() {
    this.requireBytes(8);
    const v = this.view.getBigUint64(this.pos, true);
    this.pos += 8;
    return v;
  }
  readF32() {
    this.requireBytes(4);
    const v = this.view.getFloat32(this.pos, true);
    this.pos += 4;
    return v;
  }
  readF64() {
    this.requireBytes(8);
    const v = this.view.getFloat64(this.pos, true);
    this.pos += 8;
    return v;
  }
  readVarUint() {
    let result = 0;
    let multiplier = 1;
    for (let i = 0; i < 8; i++) {
      const byte = this.readU8();
      result += (byte & 127) * multiplier;
      if ((byte & 128) === 0) {
        if (!Number.isSafeInteger(result)) {
          throw new WireError(WireErrorCode.WireCorrupted, "varuint exceeds safe integer range");
        }
        return result;
      }
      multiplier *= 128;
    }
    throw new WireError(WireErrorCode.WireCorrupted, "malformed varuint in CloverWire frame");
  }
  readRawBytes(length) {
    this.requireBytes(length);
    const slice = this.buf.subarray(this.pos, this.pos + length);
    this.pos += length;
    return slice;
  }
  readString() {
    const byteLen = this.readVarUint();
    const bytes = this.readRawBytes(byteLen);
    try {
      return decodeUtf8(bytes);
    } catch {
      throw new WireError(WireErrorCode.WireCorrupted, "invalid UTF-8 string in CloverWire frame");
    }
  }
  requireBytes(n) {
    if (this.pos + n > this.buf.byteLength) {
      throw new WireError(WireErrorCode.WireCorrupted, "unexpected end of CloverWire frame");
    }
  }
};
function makeSchema(signature, encodeBody, decodeBody, optionalInner) {
  return Object.freeze({
    signature,
    hash: fnv1a64(signature),
    optionalInner,
    encodeBody,
    decodeBody
  });
}
function makeTypedArraySchema(elemToken, Ctor, writeElem, readElem) {
  const elemBytes = Ctor.BYTES_PER_ELEMENT;
  return makeSchema(
    `typed<${elemToken}>`,
    (w, arr) => {
      w.writeVarUint(arr.length);
      if (arr.length === 0) {
        return;
      }
      if (IS_LITTLE_ENDIAN || elemBytes === 1) {
        w.writeRawBytes(new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength));
        return;
      }
      const srcView = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
      for (let i = 0; i < arr.length; i++) {
        writeElem(w, srcView, i * elemBytes);
      }
    },
    (r) => {
      const count = r.readVarUint();
      const totalBytes = count * elemBytes;
      const raw = r.readRawBytes(totalBytes);
      if (count === 0) {
        return new Ctor(0);
      }
      if (IS_LITTLE_ENDIAN || elemBytes === 1) {
        const copy = new Uint8Array(totalBytes);
        copy.set(raw);
        return new Ctor(copy.buffer, 0, count);
      }
      const out = new Ctor(count);
      const outView = new DataView(out.buffer, out.byteOffset, out.byteLength);
      for (let i = 0; i < count; i++) {
        readElem(r, outView, i * elemBytes);
      }
      return out;
    }
  );
}
var voidSchema = makeSchema(
  "void",
  () => {
  },
  () => void 0
);
var boolSchema = makeSchema(
  "bool",
  (w, v) => w.writeU8(v ? 1 : 0),
  (r) => r.readU8() !== 0
);
var i8Schema = makeSchema("i8", (w, v) => w.writeI8(v), (r) => r.readI8());
var u8Schema = makeSchema("u8", (w, v) => w.writeU8(v), (r) => r.readU8());
var i16Schema = makeSchema("i16", (w, v) => w.writeI16(v), (r) => r.readI16());
var u16Schema = makeSchema("u16", (w, v) => w.writeU16(v), (r) => r.readU16());
var i32Schema = makeSchema("i32", (w, v) => w.writeI32(v), (r) => r.readI32());
var u32Schema = makeSchema("u32", (w, v) => w.writeU32(v), (r) => r.readU32());
var i64Schema = makeSchema("i64", (w, v) => w.writeI64(v), (r) => r.readI64());
var u64Schema = makeSchema("u64", (w, v) => w.writeU64(v), (r) => r.readU64());
var f32Schema = makeSchema("f32", (w, v) => w.writeF32(v), (r) => r.readF32());
var f64Schema = makeSchema("f64", (w, v) => w.writeF64(v), (r) => r.readF64());
var strSchema = makeSchema(
  "str",
  (w, v) => w.writeString(v),
  (r) => r.readString()
);
var bytesSchema = makeSchema(
  "bytes",
  (w, v) => {
    w.writeVarUint(v.byteLength);
    w.writeRawBytes(v);
  },
  (r) => {
    const len = r.readVarUint();
    const slice = r.readRawBytes(len);
    const out = new Uint8Array(len);
    out.set(slice);
    return out;
  }
);
var Wire = Object.freeze({
  void: voidSchema,
  bool: boolSchema,
  i8: i8Schema,
  u8: u8Schema,
  i16: i16Schema,
  u16: u16Schema,
  i32: i32Schema,
  u32: u32Schema,
  i64: i64Schema,
  u64: u64Schema,
  f32: f32Schema,
  f64: f64Schema,
  str: strSchema,
  bytes: bytesSchema,
  u8Array: makeTypedArraySchema(
    "u8",
    Uint8Array,
    (w, v, off) => w.writeU8(v.getUint8(off)),
    (_r, out, _off) => void 0
  ),
  i8Array: makeTypedArraySchema(
    "i8",
    Int8Array,
    (w, v, off) => w.writeI8(v.getInt8(off)),
    (_r, out, _off) => void 0
  ),
  i16Array: makeTypedArraySchema(
    "i16",
    Int16Array,
    (w, v, off) => w.writeI16(v.getInt16(off, false)),
    (r, out, off) => out.setInt16(off, r.readI16(), false)
  ),
  u16Array: makeTypedArraySchema(
    "u16",
    Uint16Array,
    (w, v, off) => w.writeU16(v.getUint16(off, false)),
    (r, out, off) => out.setUint16(off, r.readU16(), false)
  ),
  i32Array: makeTypedArraySchema(
    "i32",
    Int32Array,
    (w, v, off) => w.writeI32(v.getInt32(off, false)),
    (r, out, off) => out.setInt32(off, r.readI32(), false)
  ),
  u32Array: makeTypedArraySchema(
    "u32",
    Uint32Array,
    (w, v, off) => w.writeU32(v.getUint32(off, false)),
    (r, out, off) => out.setUint32(off, r.readU32(), false)
  ),
  i64Array: makeTypedArraySchema(
    "i64",
    BigInt64Array,
    (w, v, off) => w.writeI64(v.getBigInt64(off, false)),
    (r, out, off) => out.setBigInt64(off, r.readI64(), false)
  ),
  u64Array: makeTypedArraySchema(
    "u64",
    BigUint64Array,
    (w, v, off) => w.writeU64(v.getBigUint64(off, false)),
    (r, out, off) => out.setBigUint64(off, r.readU64(), false)
  ),
  f32Array: makeTypedArraySchema(
    "f32",
    Float32Array,
    (w, v, off) => w.writeF32(v.getFloat32(off, false)),
    (r, out, off) => out.setFloat32(off, r.readF32(), false)
  ),
  f64Array: makeTypedArraySchema(
    "f64",
    Float64Array,
    (w, v, off) => w.writeF64(v.getFloat64(off, false)),
    (r, out, off) => out.setFloat64(off, r.readF64(), false)
  ),
  optional(inner) {
    return makeSchema(
      `opt<${inner.signature}>`,
      (w, v) => {
        if (v === void 0 || v === null) {
          w.writeU8(0);
        } else {
          w.writeU8(1);
          inner.encodeBody(w, v);
        }
      },
      (r) => {
        const present = r.readU8();
        return present !== 0 ? inner.decodeBody(r) : void 0;
      },
      inner
    );
  },
  vector(elem) {
    return makeSchema(
      `vec<${elem.signature}>`,
      (w, arr) => {
        w.writeVarUint(arr.length);
        for (let i = 0; i < arr.length; i++) {
          elem.encodeBody(w, arr[i]);
        }
      },
      (r) => {
        const count = r.readVarUint();
        const out = new Array(count);
        for (let i = 0; i < count; i++) {
          out[i] = elem.decodeBody(r);
        }
        return out;
      }
    );
  },
  fixedArray(elem, length) {
    return makeSchema(
      `arr<${elem.signature},${length}>`,
      (w, arr) => {
        if (arr.length !== length) {
          throw new WireError(
            WireErrorCode.ArityMismatch,
            `expected fixed array of length ${length}, got ${arr.length}`
          );
        }
        for (let i = 0; i < length; i++) {
          elem.encodeBody(w, arr[i]);
        }
      },
      (r) => {
        const out = new Array(length);
        for (let i = 0; i < length; i++) {
          out[i] = elem.decodeBody(r);
        }
        return out;
      }
    );
  },
  map(val) {
    return makeSchema(
      `map<str,${val.signature}>`,
      (w, obj) => {
        const keys = Object.keys(obj);
        w.writeVarUint(keys.length);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          w.writeString(k);
          val.encodeBody(w, obj[k]);
        }
      },
      (r) => {
        const count = r.readVarUint();
        const result = {};
        for (let i = 0; i < count; i++) {
          const k = r.readString();
          result[k] = val.decodeBody(r);
        }
        return result;
      }
    );
  },
  tuple(...elems) {
    const sig = `tup<${elems.map((e) => e.signature).join(",")}>`;
    return makeSchema(
      sig,
      (w, tup) => {
        if (tup.length !== elems.length) {
          throw new WireError(
            WireErrorCode.ArityMismatch,
            `expected tuple of ${elems.length} item(s), got ${tup.length}`
          );
        }
        for (let i = 0; i < elems.length; i++) {
          elems[i].encodeBody(w, tup[i]);
        }
      },
      (r) => {
        const out = new Array(elems.length);
        for (let i = 0; i < elems.length; i++) {
          out[i] = elems[i].decodeBody(r);
        }
        return out;
      }
    );
  },
  variant(...alts) {
    const sig = `var<${alts.map((a) => a.signature).join(",")}>`;
    return makeSchema(
      sig,
      (w, v) => {
        const alt = alts[v.index];
        if (!alt) {
          throw new WireError(
            WireErrorCode.InvalidArgument,
            `variant index ${v.index} out of range (0..${alts.length - 1})`
          );
        }
        w.writeVarUint(v.index);
        alt.encodeBody(w, v.value);
      },
      (r) => {
        const index = r.readVarUint();
        const alt = alts[index];
        if (!alt) {
          throw new WireError(WireErrorCode.WireCorrupted, `variant index ${index} out of bounds`);
        }
        return { index, value: alt.decodeBody(r) };
      }
    );
  },
  struct(shape) {
    const entries = Object.entries(shape);
    let optCount = 0;
    const fields = entries.map(([key, schema]) => {
      const optionalInner = schema.optionalInner;
      const optIndex = optionalInner !== void 0 ? optCount++ : -1;
      return { key, schema, optionalInner, optIndex };
    });
    const bitmaskBytes = Math.ceil(optCount / 8);
    const sig = `struct{${fields.map((f) => `${f.key}:${f.schema.signature};`).join("")}}`;
    return makeSchema(
      sig,
      (w, obj) => {
        const rec = obj;
        if (bitmaskBytes > 0) {
          const mask = new Uint8Array(bitmaskBytes);
          for (let i = 0; i < fields.length; i++) {
            const f = fields[i];
            if (f.optIndex >= 0) {
              const val = rec[f.key];
              if (val !== void 0 && val !== null) {
                mask[f.optIndex >> 3] |= 1 << (f.optIndex & 7);
              }
            }
          }
          w.writeRawBytes(mask);
        }
        for (let i = 0; i < fields.length; i++) {
          const f = fields[i];
          const val = rec[f.key];
          if (f.optionalInner !== void 0) {
            if (val !== void 0 && val !== null) {
              f.optionalInner.encodeBody(w, val);
            }
          } else {
            if (val === void 0 || val === null) {
              throw new WireError(
                WireErrorCode.MissingField,
                `missing required struct field '${f.key}'`
              );
            }
            f.schema.encodeBody(w, val);
          }
        }
      },
      (r) => {
        const mask = bitmaskBytes > 0 ? r.readRawBytes(bitmaskBytes) : void 0;
        const out = {};
        for (let i = 0; i < fields.length; i++) {
          const f = fields[i];
          if (f.optionalInner !== void 0) {
            const present = (mask[f.optIndex >> 3] & 1 << (f.optIndex & 7)) !== 0;
            if (present) {
              out[f.key] = f.optionalInner.decodeBody(r);
            }
          } else {
            out[f.key] = f.schema.decodeBody(r);
          }
        }
        return out;
      }
    );
  }
});
function encodeWire(schema, value) {
  const writer = new WireWriter();
  writer.writeHeader(WireFlags.None, schema.hash);
  schema.encodeBody(writer, value);
  return writer.finish();
}
function encodeWireVoid() {
  return encodeWire(Wire.void, void 0);
}
function encodeWireError(code, message, category = 5) {
  const writer = new WireWriter(WIRE_HEADER_BYTES + 8 + message.length * 2);
  writer.writeHeader(WireFlags.ErrorFrame, 0n);
  writer.writeI32(code);
  writer.writeU8(category & 255);
  writer.writeString(message);
  return writer.finish();
}
function encodeWireArgs(schemas, ...args) {
  if (args.length !== schemas.length) {
    throw new WireError(
      WireErrorCode.ArityMismatch,
      `expected ${schemas.length} argument(s), got ${args.length}`
    );
  }
  const tupleSig = `tup<${schemas.map((s) => s.signature).join(",")}>`;
  const writer = new WireWriter();
  writer.writeHeader(WireFlags.TupleArgs, fnv1a64(tupleSig));
  for (let i = 0; i < schemas.length; i++) {
    schemas[i].encodeBody(writer, args[i]);
  }
  return writer.finish();
}
function decodeWireArgs(schemas, frame) {
  const reader = new WireReader(frame);
  const { flags, schemaHash } = reader.readHeader();
  if ((flags & WireFlags.ErrorFrame) !== 0) {
    const code = reader.readI32();
    const category = reader.readU8();
    const message = reader.readString();
    throw new WireError(code, message, category);
  }
  const tupleSig = `tup<${schemas.map((s) => s.signature).join(",")}>`;
  const expectedHash = fnv1a64(tupleSig);
  if ((flags & WireFlags.TupleArgs) === 0 || schemaHash !== expectedHash) {
    throw new WireError(
      WireErrorCode.SchemaMismatch,
      `CloverWire tuple argument schema mismatch (expected ${tupleSig})`
    );
  }
  const out = new Array(schemas.length);
  for (let i = 0; i < schemas.length; i++) {
    out[i] = schemas[i].decodeBody(reader);
  }
  if (reader.remaining !== 0) {
    throw new WireError(WireErrorCode.WireCorrupted, "trailing bytes in CloverWire argument frame");
  }
  return out;
}
function decodeWire(schema, frame) {
  const reader = new WireReader(frame);
  const { flags, schemaHash } = reader.readHeader();
  if ((flags & WireFlags.ErrorFrame) !== 0) {
    const code = reader.readI32();
    const category = reader.readU8();
    const message = reader.readString();
    throw new WireError(code, message, category);
  }
  if (schemaHash !== schema.hash) {
    throw new WireError(
      WireErrorCode.SchemaMismatch,
      `CloverWire schema hash mismatch for '${schema.signature}'`
    );
  }
  const value = schema.decodeBody(reader);
  if (reader.remaining !== 0) {
    throw new WireError(WireErrorCode.WireCorrupted, "trailing bytes in CloverWire payload");
  }
  return value;
}

// src/sdk/events.ts
var EventPriority = {
  Monitor: -128,
  Lowest: 0,
  Low: 1,
  Normal: 2,
  High: 3,
  Highest: 4
};

// src/sdk/plugin.ts
function definePlugin(plugin) {
  return plugin;
}

// src/sdk/runtime.ts
function runtime() {
  const api = globalThis.clovernt;
  if (!api) {
    throw new Error("@clovernt/sdk: the CloverNT runtime is not available (the `clovernt` global is missing)");
  }
  return api;
}
function proxy() {
  return new Proxy({}, {
    get: (_target, property) => runtime()[property]
  });
}
var clovernt = proxy();
var cloverntRenderer = proxy();

// src/sdk/settings.ts
function registerSettingsPage(config) {
  return cloverntRenderer.ui.registerSettingsPage(config);
}
function unregisterSettingsPage(id) {
  return cloverntRenderer.ui.unregisterSettingsPage(id);
}
function openCloverSettings(target) {
  return cloverntRenderer.ui.openSettings(target);
}

exports.EventPriority = EventPriority;
exports.Wire = Wire;
exports.WireError = WireError;
exports.WireErrorCode = WireErrorCode;
exports.WireFlags = WireFlags;
exports.WireReader = WireReader;
exports.WireWriter = WireWriter;
exports.clovernt = clovernt;
exports.cloverntRenderer = cloverntRenderer;
exports.decodeWire = decodeWire;
exports.decodeWireArgs = decodeWireArgs;
exports.definePlugin = definePlugin;
exports.encodeWire = encodeWire;
exports.encodeWireArgs = encodeWireArgs;
exports.encodeWireError = encodeWireError;
exports.encodeWireVoid = encodeWireVoid;
exports.fnv1a64 = fnv1a64;
exports.openCloverSettings = openCloverSettings;
exports.registerSettingsPage = registerSettingsPage;
exports.unregisterSettingsPage = unregisterSettingsPage;
