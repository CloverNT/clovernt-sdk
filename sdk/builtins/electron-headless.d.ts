declare function noop(): void;
declare function noopFalse(): boolean;
declare function noopResolved(): Promise<void>;
export declare const app: {
    on: typeof noop;
    once: typeof noop;
    removeListener: typeof noop;
    off: typeof noop;
    quit: typeof noop;
    exit: typeof noop;
    relaunch: typeof noop;
    isReady: typeof noopFalse;
    whenReady: typeof noopResolved;
    getVersion: () => string;
    getPath: (_name?: string) => string;
    setPath: typeof noop;
    getAppPath: () => string;
    commandLine: {
        appendSwitch: typeof noop;
        appendArgument: typeof noop;
        hasSwitch: typeof noopFalse;
        getSwitchValue: () => string;
    };
};
export declare const ipcMain: {
    on: typeof noop;
    once: typeof noop;
    handle: typeof noop;
    handleOnce: typeof noop;
    removeListener: typeof noop;
    removeAllListeners: typeof noop;
    removeHandler: typeof noop;
};
export declare const ipcRenderer: {
    on: typeof noop;
    once: typeof noop;
    removeListener: typeof noop;
    removeAllListeners: typeof noop;
    send: typeof noop;
    sendSync: () => undefined;
    invoke: typeof noopResolved;
    postMessage: typeof noop;
};
export declare const contextBridge: {
    exposeInMainWorld: typeof noop;
    exposeInIsolatedWorld: typeof noop;
};
export declare const webFrame: {
    executeJavaScript: typeof noopResolved;
    executeJavaScriptInIsolatedWorld: typeof noopResolved;
    insertCSS: () => string;
    removeInsertedCSS: typeof noop;
};
export declare const session: {
    defaultSession: {
        webRequest: {
            onHeadersReceived: typeof noop;
            onBeforeRequest: typeof noop;
            onBeforeSendHeaders: typeof noop;
            onSendHeaders: typeof noop;
            onResponseStarted: typeof noop;
            onBeforeRedirect: typeof noop;
            onCompleted: typeof noop;
            onErrorOccurred: typeof noop;
        };
        protocol: {
            handle: typeof noop;
            unhandle: typeof noop;
            isProtocolHandled: typeof noopFalse;
            registerFileProtocol: typeof noopFalse;
            registerStringProtocol: typeof noopFalse;
            registerBufferProtocol: typeof noopFalse;
            registerHttpProtocol: typeof noopFalse;
            unregisterProtocol: typeof noopFalse;
        };
        registerPreloadScript: () => string;
        unregisterPreloadScript: typeof noop;
        getPreloadScripts: () => unknown[];
        setPreloads: typeof noop;
        getPreloads: () => string[];
        clearCache: typeof noopResolved;
    };
    fromPartition: (_partition?: string) => {
        webRequest: {
            onHeadersReceived: typeof noop;
            onBeforeRequest: typeof noop;
            onBeforeSendHeaders: typeof noop;
            onSendHeaders: typeof noop;
            onResponseStarted: typeof noop;
            onBeforeRedirect: typeof noop;
            onCompleted: typeof noop;
            onErrorOccurred: typeof noop;
        };
        protocol: {
            handle: typeof noop;
            unhandle: typeof noop;
            isProtocolHandled: typeof noopFalse;
            registerFileProtocol: typeof noopFalse;
            registerStringProtocol: typeof noopFalse;
            registerBufferProtocol: typeof noopFalse;
            registerHttpProtocol: typeof noopFalse;
            unregisterProtocol: typeof noopFalse;
        };
        registerPreloadScript: () => string;
        unregisterPreloadScript: typeof noop;
        getPreloadScripts: () => unknown[];
        setPreloads: typeof noop;
        getPreloads: () => string[];
        clearCache: typeof noopResolved;
    };
};
export declare const protocol: {
    registerSchemesAsPrivileged: typeof noop;
    handle: typeof noop;
    unhandle: typeof noop;
    isProtocolHandled: typeof noopFalse;
};
export declare const webContents: {
    getAllWebContents: () => unknown[];
    getFocusedWebContents: () => null;
    fromId: () => null;
};
export declare class BrowserWindow {
    static getAllWindows(): BrowserWindow[];
    static getFocusedWindow(): BrowserWindow | null;
    static fromWebContents(): BrowserWindow | null;
    static fromId(): BrowserWindow | null;
}
export declare const shell: {
    openExternal: typeof noopResolved;
    openPath: () => Promise<string>;
    showItemInFolder: typeof noop;
    beep: typeof noop;
};
export declare const dialog: {
    showOpenDialog: () => Promise<{
        canceled: boolean;
        filePaths: string[];
    }>;
    showSaveDialog: () => Promise<{
        canceled: boolean;
        filePath: string;
    }>;
    showMessageBox: () => Promise<{
        response: number;
        checkboxChecked: boolean;
    }>;
    showErrorBox: typeof noop;
};
export declare const clipboard: {
    readText: () => string;
    writeText: typeof noop;
    clear: typeof noop;
};
export declare const nativeImage: {
    createEmpty: () => {
        isEmpty: () => boolean;
    };
    createFromPath: () => {
        isEmpty: () => boolean;
    };
    createFromBuffer: () => {
        isEmpty: () => boolean;
    };
    createFromDataURL: () => {
        isEmpty: () => boolean;
    };
};
export declare const nativeTheme: {
    shouldUseDarkColors: boolean;
    themeSource: "system";
    on: typeof noop;
    once: typeof noop;
    off: typeof noop;
    removeListener: typeof noop;
};
export declare const screen: {
    getPrimaryDisplay: () => {
        id: number;
        bounds: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
    };
    getAllDisplays: () => unknown[];
    getCursorScreenPoint: () => {
        x: number;
        y: number;
    };
    on: typeof noop;
    off: typeof noop;
    removeListener: typeof noop;
};
export declare const Menu: {
    buildFromTemplate: () => {};
    setApplicationMenu: typeof noop;
    getApplicationMenu: () => null;
};
export declare class MenuItem {
}
export declare class Tray {
    destroy(): void;
    setToolTip(): void;
    setContextMenu(): void;
    on(): this;
}
export declare class Notification {
    static isSupported(): boolean;
    show(): void;
    close(): void;
    on(): this;
}
export declare const globalShortcut: {
    register: typeof noopFalse;
    registerAll: typeof noop;
    isRegistered: typeof noopFalse;
    unregister: typeof noop;
    unregisterAll: typeof noop;
};
export declare const safeStorage: {
    isEncryptionAvailable: typeof noopFalse;
    encryptString: (plainText: string) => Uint8Array;
    decryptString: (encrypted: ArrayBufferView) => string;
};
export declare const powerMonitor: {
    on: typeof noop;
    once: typeof noop;
    off: typeof noop;
    removeListener: typeof noop;
};
export declare const net: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
};
declare const electronStub: {
    app: {
        on: typeof noop;
        once: typeof noop;
        removeListener: typeof noop;
        off: typeof noop;
        quit: typeof noop;
        exit: typeof noop;
        relaunch: typeof noop;
        isReady: typeof noopFalse;
        whenReady: typeof noopResolved;
        getVersion: () => string;
        getPath: (_name?: string) => string;
        setPath: typeof noop;
        getAppPath: () => string;
        commandLine: {
            appendSwitch: typeof noop;
            appendArgument: typeof noop;
            hasSwitch: typeof noopFalse;
            getSwitchValue: () => string;
        };
    };
    ipcMain: {
        on: typeof noop;
        once: typeof noop;
        handle: typeof noop;
        handleOnce: typeof noop;
        removeListener: typeof noop;
        removeAllListeners: typeof noop;
        removeHandler: typeof noop;
    };
    ipcRenderer: {
        on: typeof noop;
        once: typeof noop;
        removeListener: typeof noop;
        removeAllListeners: typeof noop;
        send: typeof noop;
        sendSync: () => undefined;
        invoke: typeof noopResolved;
        postMessage: typeof noop;
    };
    contextBridge: {
        exposeInMainWorld: typeof noop;
        exposeInIsolatedWorld: typeof noop;
    };
    webFrame: {
        executeJavaScript: typeof noopResolved;
        executeJavaScriptInIsolatedWorld: typeof noopResolved;
        insertCSS: () => string;
        removeInsertedCSS: typeof noop;
    };
    session: {
        defaultSession: {
            webRequest: {
                onHeadersReceived: typeof noop;
                onBeforeRequest: typeof noop;
                onBeforeSendHeaders: typeof noop;
                onSendHeaders: typeof noop;
                onResponseStarted: typeof noop;
                onBeforeRedirect: typeof noop;
                onCompleted: typeof noop;
                onErrorOccurred: typeof noop;
            };
            protocol: {
                handle: typeof noop;
                unhandle: typeof noop;
                isProtocolHandled: typeof noopFalse;
                registerFileProtocol: typeof noopFalse;
                registerStringProtocol: typeof noopFalse;
                registerBufferProtocol: typeof noopFalse;
                registerHttpProtocol: typeof noopFalse;
                unregisterProtocol: typeof noopFalse;
            };
            registerPreloadScript: () => string;
            unregisterPreloadScript: typeof noop;
            getPreloadScripts: () => unknown[];
            setPreloads: typeof noop;
            getPreloads: () => string[];
            clearCache: typeof noopResolved;
        };
        fromPartition: (_partition?: string) => {
            webRequest: {
                onHeadersReceived: typeof noop;
                onBeforeRequest: typeof noop;
                onBeforeSendHeaders: typeof noop;
                onSendHeaders: typeof noop;
                onResponseStarted: typeof noop;
                onBeforeRedirect: typeof noop;
                onCompleted: typeof noop;
                onErrorOccurred: typeof noop;
            };
            protocol: {
                handle: typeof noop;
                unhandle: typeof noop;
                isProtocolHandled: typeof noopFalse;
                registerFileProtocol: typeof noopFalse;
                registerStringProtocol: typeof noopFalse;
                registerBufferProtocol: typeof noopFalse;
                registerHttpProtocol: typeof noopFalse;
                unregisterProtocol: typeof noopFalse;
            };
            registerPreloadScript: () => string;
            unregisterPreloadScript: typeof noop;
            getPreloadScripts: () => unknown[];
            setPreloads: typeof noop;
            getPreloads: () => string[];
            clearCache: typeof noopResolved;
        };
    };
    protocol: {
        registerSchemesAsPrivileged: typeof noop;
        handle: typeof noop;
        unhandle: typeof noop;
        isProtocolHandled: typeof noopFalse;
    };
    webContents: {
        getAllWebContents: () => unknown[];
        getFocusedWebContents: () => null;
        fromId: () => null;
    };
    BrowserWindow: typeof BrowserWindow;
    shell: {
        openExternal: typeof noopResolved;
        openPath: () => Promise<string>;
        showItemInFolder: typeof noop;
        beep: typeof noop;
    };
    dialog: {
        showOpenDialog: () => Promise<{
            canceled: boolean;
            filePaths: string[];
        }>;
        showSaveDialog: () => Promise<{
            canceled: boolean;
            filePath: string;
        }>;
        showMessageBox: () => Promise<{
            response: number;
            checkboxChecked: boolean;
        }>;
        showErrorBox: typeof noop;
    };
    clipboard: {
        readText: () => string;
        writeText: typeof noop;
        clear: typeof noop;
    };
    nativeImage: {
        createEmpty: () => {
            isEmpty: () => boolean;
        };
        createFromPath: () => {
            isEmpty: () => boolean;
        };
        createFromBuffer: () => {
            isEmpty: () => boolean;
        };
        createFromDataURL: () => {
            isEmpty: () => boolean;
        };
    };
    nativeTheme: {
        shouldUseDarkColors: boolean;
        themeSource: "system";
        on: typeof noop;
        once: typeof noop;
        off: typeof noop;
        removeListener: typeof noop;
    };
    screen: {
        getPrimaryDisplay: () => {
            id: number;
            bounds: {
                x: number;
                y: number;
                width: number;
                height: number;
            };
        };
        getAllDisplays: () => unknown[];
        getCursorScreenPoint: () => {
            x: number;
            y: number;
        };
        on: typeof noop;
        off: typeof noop;
        removeListener: typeof noop;
    };
    Menu: {
        buildFromTemplate: () => {};
        setApplicationMenu: typeof noop;
        getApplicationMenu: () => null;
    };
    MenuItem: typeof MenuItem;
    Tray: typeof Tray;
    Notification: typeof Notification;
    globalShortcut: {
        register: typeof noopFalse;
        registerAll: typeof noop;
        isRegistered: typeof noopFalse;
        unregister: typeof noop;
        unregisterAll: typeof noop;
    };
    safeStorage: {
        isEncryptionAvailable: typeof noopFalse;
        encryptString: (plainText: string) => Uint8Array;
        decryptString: (encrypted: ArrayBufferView) => string;
    };
    powerMonitor: {
        on: typeof noop;
        once: typeof noop;
        off: typeof noop;
        removeListener: typeof noop;
    };
    net: {
        fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
    };
};
export default electronStub;
