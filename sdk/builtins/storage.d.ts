import type { PluginConfig, PluginStorage } from "../../clovernt.gen";
import type { TypedPluginConfig } from "../plugin";
import type { MainCloverApi } from "../runtime";
export type { PluginConfig, PluginStorage, TypedPluginConfig };
export declare function storage(pluginName?: string): PluginStorage;
export declare const config: MainCloverApi["config"];
declare const storageApi: {
    storage: typeof storage;
    config: {
        <T extends Record<string, unknown> = Record<string, unknown>>(defaults?: T): TypedPluginConfig<T>;
        <T extends Record<string, unknown> = Record<string, unknown>>(pluginName: string, defaults?: T): TypedPluginConfig<T>;
    };
};
export default storageApi;
