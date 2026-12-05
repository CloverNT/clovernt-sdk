import type { ForwardNode, MessageSegment, Peer } from "../clovernt.gen";
export type { ForwardNode, MessageSegment, Peer };
export declare const ChatType: {
    readonly Private: 1;
    readonly Group: 2;
    readonly Temp: 100;
};
export type ChatTypeValue = (typeof ChatType)[keyof typeof ChatType];
export type UinLike = number | string;
export interface PeerInput {
    chatType: ChatTypeValue | number;
    peerUid: string;
    guildId?: string;
}
export interface ForwardNodeInput {
    senderUin?: number | bigint;
    senderUid?: string;
    senderName?: string;
    timestamp?: number | bigint;
    messageId?: number;
    msgId?: string;
    segments?: MessageSegment[];
    content?: Sendable;
}
export type Sendable = string | MessageSegment | ReadonlyArray<MessageSegment> | {
    build: () => MessageSegment[];
};
export declare const Peers: {
    readonly private: (peerUid: string) => Peer;
    readonly group: (groupId: UinLike) => Peer;
    readonly temp: (peerUid: string, guildId?: string) => Peer;
};
export declare const seg: {
    readonly text: (text: string) => MessageSegment;
    readonly at: (uin: UinLike | bigint, name?: string, uid?: string) => MessageSegment;
    readonly atAll: () => MessageSegment;
    readonly face: (id: number, options?: {
        name?: string;
        isLarge?: boolean;
    }) => MessageSegment;
    readonly marketFace: (emojiId: string, emojiPackageId: number, key: string, summary?: string) => MessageSegment;
    readonly reply: (messageIdOrMsgId: number | string, msgSeq?: number | bigint) => MessageSegment;
    readonly image: (file: string, options?: {
        summary?: string;
        subType?: number;
        url?: string;
        md5?: string;
    }) => MessageSegment;
    readonly record: (file: string, duration?: number) => MessageSegment;
    readonly video: (file: string, options?: {
        thumb?: string;
        duration?: number;
    }) => MessageSegment;
    readonly file: (file: string, name?: string) => MessageSegment;
    readonly json: (data: string | Record<string, unknown>) => MessageSegment;
    readonly xml: (data: string, serviceId?: number) => MessageSegment;
    readonly markdown: (content: string) => MessageSegment;
    readonly forward: (nodesOrResId: ReadonlyArray<ForwardNodeInput> | string, options?: {
        prompt?: string;
        summary?: string;
        source?: string;
    }) => MessageSegment;
    readonly dice: (value?: number) => MessageSegment;
    readonly rps: (value?: number) => MessageSegment;
    readonly poke: (pokeType?: number, pokeId?: number, strength?: number) => MessageSegment;
    readonly location: (lat: number, lon: number, title?: string, address?: string) => MessageSegment;
    readonly music: (platform: "qq" | "163" | "xm" | "custom" | (string & {}), options: {
        id?: string;
        url?: string;
        audio?: string;
        title?: string;
        content?: string;
        image?: string;
    }) => MessageSegment;
    readonly contact: (contactType: "qq" | "group", id: UinLike | bigint, title?: string) => MessageSegment;
};
export declare class MessageBuilder {
    #private;
    get length(): number;
    get segments(): ReadonlyArray<MessageSegment>;
    add(segment: Sendable): this;
    text(text: string): this;
    at(uin: UinLike | bigint, name?: string, uid?: string): this;
    atAll(): this;
    face(id: number, options?: {
        name?: string;
        isLarge?: boolean;
    }): this;
    marketFace(emojiId: string, emojiPackageId: number, key: string, summary?: string): this;
    reply(messageIdOrMsgId: number | string, msgSeq?: number | bigint): this;
    image(file: string, options?: {
        summary?: string;
        subType?: number;
        url?: string;
        md5?: string;
    }): this;
    record(file: string, duration?: number): this;
    video(file: string, options?: {
        thumb?: string;
        duration?: number;
    }): this;
    file(file: string, name?: string): this;
    json(data: string | Record<string, unknown>): this;
    xml(data: string, serviceId?: number): this;
    markdown(content: string): this;
    forward(nodesOrResId: ReadonlyArray<ForwardNodeInput> | string, options?: {
        prompt?: string;
        summary?: string;
        source?: string;
    }): this;
    dice(value?: number): this;
    rps(value?: number): this;
    poke(pokeType?: number, pokeId?: number, strength?: number): this;
    location(lat: number, lon: number, title?: string, address?: string): this;
    music(platform: "qq" | "163" | "xm" | "custom" | (string & {}), options: {
        id?: string;
        url?: string;
        audio?: string;
        title?: string;
        content?: string;
        image?: string;
    }): this;
    contact(contactType: "qq" | "group", id: UinLike | bigint, title?: string): this;
    clear(): this;
    build(): MessageSegment[];
}
