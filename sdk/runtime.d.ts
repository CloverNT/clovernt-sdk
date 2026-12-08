import type { Bridge, HostEnvironment, NtClientApi, PacketApi, PluginStorage } from "../clovernt.gen";
import type { CloverEvents } from "./events";
import type { LoadedPlugin, LoaderConfig, TypedPluginConfig } from "./plugin";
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
    readonly plugins: LoadedPlugin[];
    readonly deasync: Deasync;
    readonly events: CloverEvents;
    readonly bridge: Bridge;
    readonly packet: PacketApi;
    readonly nt: NtClientApi;
    log: (scope: string) => CloverLogger;
    storage: (pluginName?: string) => PluginStorage;
    config: {
        <T extends Record<string, unknown> = Record<string, unknown>>(defaults?: T): TypedPluginConfig<T>;
        <T extends Record<string, unknown> = Record<string, unknown>>(pluginName: string, defaults?: T): TypedPluginConfig<T>;
    };
    loadPlugin: (name: string) => boolean;
    unloadPlugin: (name: string) => boolean;
    reloadPlugin: (name: string) => boolean;
    rescan: () => number;
    registerLoader: (config: LoaderConfig) => boolean;
    unregisterLoader: (id: string) => boolean;
}
export interface RendererCloverApi {
    readonly ui: CloverUiApi;
    readonly runtime: CloverRuntimeApi;
    readonly fonts: CloverFontsApi;
    readonly bridge: CloverRendererBridgeApi;
    log: (scope: string) => CloverLogger;
    invoke: (channel: string, ...args: unknown[]) => Promise<unknown>;
    send: (channel: string, ...args: unknown[]) => void;
    on: (channel: string, listener: (...args: unknown[]) => void) => () => void;
}
export type CloverApi = MainCloverApi | RendererCloverApi;
/**
 * The runtime object installed by the framework, read on every access so a runtime installed after this copy loaded is
 * the one plugins see.
 */
export declare function cloverntGlobal(): MainCloverApi;
/** The renderer half of the runtime object, or `undefined` outside the settings renderer. */
export declare function rendererGlobal(): RendererCloverApi | undefined;
export declare const clovernt: MainCloverApi;
export declare const cloverntRenderer: RendererCloverApi;
