import type { Bridge, CloverPluginLoaderConfig, HostEnvironment, NtClientApi, PacketApi, PluginListing, PluginStorage } from "../clovernt.gen";
import type { CloverEvents } from "./events";
import type { TypedPluginConfig } from "./plugin";
import type { CloverChatApi, CloverDomApi, CloverIpcApi, CloverPageApi, CloverStoresApi, CloverVueApi, CloverWebpackApi, CloverWindowsApi } from "./shared/hooks";
import type { CloverLogger } from "./shared/log";
import type { CloverFontsApi, CloverRendererBridgeApi, CloverRuntimeApi } from "./shared/public";
import type { CloverUiApi } from "./shared/settings";
export interface Deasync {
    loopWhile: (predicate: () => boolean) => void;
    await: <T>(promise: PromiseLike<T>) => T;
}
export interface MainCloverApi {
    readonly version: string;
    readonly loaderVersion: string;
    readonly qqVersion: string;
    readonly coreDir: string;
    readonly pluginsDir: string;
    readonly env: HostEnvironment;
    readonly plugins: PluginListing[];
    readonly deasync: Deasync;
    readonly events: CloverEvents;
    readonly bridge: Bridge;
    readonly packet: PacketApi;
    readonly nt: NtClientApi;
    readonly ipc: CloverIpcApi;
    readonly windows: CloverWindowsApi;
    log: (scope: string) => CloverLogger;
    storage: (pluginName?: string) => PluginStorage;
    config: {
        <T extends Record<string, unknown> = Record<string, unknown>>(defaults?: T): TypedPluginConfig<T>;
        <T extends Record<string, unknown> = Record<string, unknown>>(pluginName: string, defaults?: T): TypedPluginConfig<T>;
    };
    loadPlugin: (name: string) => boolean;
    unloadPlugin: (name: string) => boolean;
    reloadPlugin: (name: string) => boolean;
    enablePlugin: (name: string) => boolean;
    disablePlugin: (name: string) => boolean;
    isPluginDisabled: (name: string) => boolean;
    rescan: () => number;
    registerLoader: (config: CloverPluginLoaderConfig) => boolean;
    unregisterLoader: (id: string) => boolean;
}
export interface PreloadCloverApi {
    readonly bridge: CloverRendererBridgeApi;
    log: (scope: string) => CloverLogger;
    invoke: (channel: string, ...args: unknown[]) => Promise<unknown>;
    send: (channel: string, ...args: unknown[]) => void;
    on: (channel: string, listener: (...args: unknown[]) => void) => () => void;
}
export interface RendererCloverApi extends PreloadCloverApi {
    readonly ui: CloverUiApi;
    readonly runtime: CloverRuntimeApi;
    readonly fonts: CloverFontsApi;
    readonly page: CloverPageApi;
    readonly dom: CloverDomApi;
    readonly webpack: CloverWebpackApi;
    readonly stores: CloverStoresApi;
    readonly vue: CloverVueApi;
    readonly chat: CloverChatApi;
}
export type CloverApi = MainCloverApi | PreloadCloverApi | RendererCloverApi;
/**
 * The runtime object installed by the framework, read on every access so a runtime installed after this copy loaded is
 * the one plugins see.
 */
export declare function cloverntGlobal(): MainCloverApi;
/** The preload/renderer IPC runtime (`globalThis.clovernt`), or `undefined` outside a trusted QQ page. */
export declare function preloadGlobal(): PreloadCloverApi | undefined;
/** The renderer main-world runtime (`window.clovernt`), or `undefined` outside a trusted top-level renderer page. */
export declare function rendererGlobal(): RendererCloverApi | undefined;
export declare const clovernt: MainCloverApi;
export declare const cloverntPreload: PreloadCloverApi;
export declare const cloverntRenderer: RendererCloverApi;
