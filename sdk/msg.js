var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var _segments;
const ChatType = {
  Private: 1,
  Group: 2,
  Temp: 100
};
const Peers = {
  private(peerUid) {
    return { chatType: ChatType.Private, peerUid, guildId: void 0 };
  },
  group(groupId) {
    return {
      chatType: ChatType.Group,
      peerUid: String(groupId),
      guildId: void 0
    };
  },
  temp(peerUid, guildId) {
    return { chatType: ChatType.Temp, peerUid, guildId };
  }
};
function toBigIntUin(uin) {
  return typeof uin === "bigint" ? uin : BigInt(uin);
}
function isSegmentArray(input) {
  return Array.isArray(input);
}
function isSegmentBuilder(input) {
  return typeof input.build === "function";
}
function normalizeSegments(input) {
  if (typeof input === "string") {
    return [
      { type: "text", text: input }
    ];
  }
  if (isSegmentArray(input)) {
    return [...input];
  }
  if (isSegmentBuilder(input)) {
    return input.build();
  }
  return [input];
}
function stringifyWithBigInt(value) {
  return JSON.stringify(value, (_k, v) => typeof v === "bigint" ? v.toString() : v);
}
function encodeForwardNodes(nodes) {
  return stringifyWithBigInt(nodes.map((node) => {
    const segs = node.segments ?? (node.content === void 0 ? [] : normalizeSegments(node.content));
    return {
      senderUin: node.senderUin === void 0 ? "0" : String(node.senderUin),
      senderUid: node.senderUid ?? "",
      senderName: node.senderName ?? "",
      timestamp: node.timestamp === void 0 ? "0" : String(node.timestamp),
      messageId: node.messageId ?? 0,
      msgId: node.msgId ?? "",
      segments: segs
    };
  }));
}
const seg = {
  text(text) {
    return { type: "text", text };
  },
  at(uin, name, uid) {
    return {
      type: "at",
      uin: toBigIntUin(uin),
      name,
      uid
    };
  },
  atAll() {
    return { type: "atAll", text: "@\u5168\u4F53\u6210\u5458" };
  },
  face(id, options) {
    return {
      type: "face",
      id: String(id),
      name: options?.name,
      subType: options?.isLarge ? 1 : void 0
    };
  },
  marketFace(emojiId, emojiPackageId, key, summary) {
    return {
      type: "marketFace",
      id: emojiId,
      width: emojiPackageId,
      md5: key,
      summary
    };
  },
  reply(messageIdOrMsgId, msgSeq) {
    return {
      type: "reply",
      id: String(messageIdOrMsgId),
      size: msgSeq === void 0 ? void 0 : BigInt(msgSeq)
    };
  },
  image(file, options) {
    return {
      type: "image",
      file,
      summary: options?.summary,
      subType: options?.subType,
      url: options?.url,
      md5: options?.md5
    };
  },
  record(file, duration) {
    return { type: "record", file, duration };
  },
  video(file, options) {
    return {
      type: "video",
      file,
      duration: options?.duration,
      extra: options?.thumb ? { thumb: options.thumb } : void 0
    };
  },
  file(file, name) {
    return { type: "file", file, name };
  },
  json(data) {
    return {
      type: "json",
      text: typeof data === "string" ? data : stringifyWithBigInt(data)
    };
  },
  xml(data, serviceId = 60) {
    return { type: "xml", text: data, subType: serviceId };
  },
  markdown(content) {
    return { type: "markdown", text: content };
  },
  forward(nodesOrResId, options) {
    if (typeof nodesOrResId === "string") {
      return {
        type: "forward",
        id: nodesOrResId,
        text: options?.prompt,
        summary: options?.summary
      };
    }
    return {
      type: "forward",
      text: options?.prompt ?? "[\u804A\u5929\u8BB0\u5F55]",
      summary: options?.summary,
      extra: {
        nodesJson: encodeForwardNodes(nodesOrResId),
        ...options?.source ? { source: options.source } : {}
      }
    };
  },
  dice(value) {
    return {
      type: "dice",
      id: value === void 0 ? void 0 : String(value),
      duration: value
    };
  },
  rps(value) {
    return {
      type: "rps",
      id: value === void 0 ? void 0 : String(value),
      duration: value
    };
  },
  poke(pokeType = 1, pokeId = 0, strength = 0) {
    return {
      type: "poke",
      width: pokeType,
      height: pokeId,
      duration: strength
    };
  },
  location(lat, lon, title, address) {
    return {
      type: "location",
      name: title,
      summary: address,
      extra: {
        lat: String(lat),
        lon: String(lon)
      }
    };
  },
  music(platform, options) {
    const extra = { platform };
    if (options.audio)
      extra.audio = options.audio;
    if (options.content)
      extra.content = options.content;
    if (options.image)
      extra.image = options.image;
    return {
      type: "music",
      id: options.id,
      url: options.url,
      name: options.title,
      extra
    };
  },
  contact(contactType, id, title) {
    return {
      type: "contact",
      uin: toBigIntUin(id),
      name: title,
      extra: { contactType }
    };
  }
};
class MessageBuilder {
  constructor() {
    __privateAdd(this, _segments, []);
  }
  get length() {
    return __privateGet(this, _segments).length;
  }
  get segments() {
    return __privateGet(this, _segments);
  }
  add(segment) {
    __privateGet(this, _segments).push(...normalizeSegments(segment));
    return this;
  }
  text(text) {
    __privateGet(this, _segments).push(seg.text(text));
    return this;
  }
  at(uin, name, uid) {
    __privateGet(this, _segments).push(seg.at(uin, name, uid));
    return this;
  }
  atAll() {
    __privateGet(this, _segments).push(seg.atAll());
    return this;
  }
  face(id, options) {
    __privateGet(this, _segments).push(seg.face(id, options));
    return this;
  }
  marketFace(emojiId, emojiPackageId, key, summary) {
    __privateGet(this, _segments).push(seg.marketFace(emojiId, emojiPackageId, key, summary));
    return this;
  }
  reply(messageIdOrMsgId, msgSeq) {
    __privateGet(this, _segments).push(seg.reply(messageIdOrMsgId, msgSeq));
    return this;
  }
  image(file, options) {
    __privateGet(this, _segments).push(seg.image(file, options));
    return this;
  }
  record(file, duration) {
    __privateGet(this, _segments).push(seg.record(file, duration));
    return this;
  }
  video(file, options) {
    __privateGet(this, _segments).push(seg.video(file, options));
    return this;
  }
  file(file, name) {
    __privateGet(this, _segments).push(seg.file(file, name));
    return this;
  }
  json(data) {
    __privateGet(this, _segments).push(seg.json(data));
    return this;
  }
  xml(data, serviceId = 60) {
    __privateGet(this, _segments).push(seg.xml(data, serviceId));
    return this;
  }
  markdown(content) {
    __privateGet(this, _segments).push(seg.markdown(content));
    return this;
  }
  forward(nodesOrResId, options) {
    __privateGet(this, _segments).push(seg.forward(nodesOrResId, options));
    return this;
  }
  dice(value) {
    __privateGet(this, _segments).push(seg.dice(value));
    return this;
  }
  rps(value) {
    __privateGet(this, _segments).push(seg.rps(value));
    return this;
  }
  poke(pokeType = 1, pokeId = 0, strength = 0) {
    __privateGet(this, _segments).push(seg.poke(pokeType, pokeId, strength));
    return this;
  }
  location(lat, lon, title, address) {
    __privateGet(this, _segments).push(seg.location(lat, lon, title, address));
    return this;
  }
  music(platform, options) {
    __privateGet(this, _segments).push(seg.music(platform, options));
    return this;
  }
  contact(contactType, id, title) {
    __privateGet(this, _segments).push(seg.contact(contactType, id, title));
    return this;
  }
  clear() {
    __privateGet(this, _segments).length = 0;
    return this;
  }
  build() {
    return [...__privateGet(this, _segments)];
  }
}
_segments = new WeakMap();
export {
  ChatType,
  MessageBuilder,
  Peers,
  seg
};
