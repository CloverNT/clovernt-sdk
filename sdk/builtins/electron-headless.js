function noop() {
}
function noopFalse() {
  return false;
}
function noopResolved() {
  return Promise.resolve();
}
function getRuntime() {
  return globalThis.clovernt;
}
const app = {
  on: noop,
  once: noop,
  removeListener: noop,
  off: noop,
  quit: noop,
  exit: noop,
  relaunch: noop,
  isReady: noopFalse,
  whenReady: noopResolved,
  getVersion: () => getRuntime()?.qqVersion ?? "0.0.0",
  getPath: (_name) => getRuntime()?.env?.dataDir ?? "",
  setPath: noop,
  getAppPath: () => getRuntime()?.env?.dataDir ?? "",
  commandLine: {
    appendSwitch: noop,
    appendArgument: noop,
    hasSwitch: noopFalse,
    getSwitchValue: () => ""
  }
};
const ipcMain = {
  on: noop,
  once: noop,
  handle: noop,
  handleOnce: noop,
  removeListener: noop,
  removeAllListeners: noop,
  removeHandler: noop
};
const ipcRenderer = {
  on: noop,
  once: noop,
  removeListener: noop,
  removeAllListeners: noop,
  send: noop,
  sendSync: () => void 0,
  invoke: noopResolved,
  postMessage: noop
};
const contextBridge = {
  exposeInMainWorld: noop,
  exposeInIsolatedWorld: noop
};
const webFrame = {
  executeJavaScript: noopResolved,
  executeJavaScriptInIsolatedWorld: noopResolved,
  insertCSS: () => "",
  removeInsertedCSS: noop
};
const webRequest = {
  onHeadersReceived: noop,
  onBeforeRequest: noop,
  onBeforeSendHeaders: noop,
  onSendHeaders: noop,
  onResponseStarted: noop,
  onBeforeRedirect: noop,
  onCompleted: noop,
  onErrorOccurred: noop
};
const sessionProtocol = {
  handle: noop,
  unhandle: noop,
  isProtocolHandled: noopFalse,
  registerFileProtocol: noopFalse,
  registerStringProtocol: noopFalse,
  registerBufferProtocol: noopFalse,
  registerHttpProtocol: noopFalse,
  unregisterProtocol: noopFalse
};
const defaultSession = {
  webRequest,
  protocol: sessionProtocol,
  registerPreloadScript: () => "",
  unregisterPreloadScript: noop,
  getPreloadScripts: () => [],
  setPreloads: noop,
  getPreloads: () => [],
  clearCache: noopResolved
};
const session = {
  defaultSession,
  fromPartition: (_partition) => defaultSession
};
const protocol = {
  registerSchemesAsPrivileged: noop,
  handle: noop,
  unhandle: noop,
  isProtocolHandled: noopFalse
};
const webContents = {
  getAllWebContents: () => [],
  getFocusedWebContents: () => null,
  fromId: () => null
};
class BrowserWindow {
  static getAllWindows() {
    return [];
  }
  static getFocusedWindow() {
    return null;
  }
  static fromWebContents() {
    return null;
  }
  static fromId() {
    return null;
  }
}
const shell = {
  openExternal: noopResolved,
  openPath: () => Promise.resolve(""),
  showItemInFolder: noop,
  beep: noop
};
const dialog = {
  showOpenDialog: () => Promise.resolve({ canceled: true, filePaths: [] }),
  showSaveDialog: () => Promise.resolve({ canceled: true, filePath: "" }),
  showMessageBox: () => Promise.resolve({ response: 0, checkboxChecked: false }),
  showErrorBox: noop
};
const clipboard = {
  readText: () => "",
  writeText: noop,
  clear: noop
};
const nativeImage = {
  createEmpty: () => ({
    isEmpty: () => true
  }),
  createFromPath: () => ({
    isEmpty: () => true
  }),
  createFromBuffer: () => ({
    isEmpty: () => true
  }),
  createFromDataURL: () => ({
    isEmpty: () => true
  })
};
const nativeTheme = {
  shouldUseDarkColors: false,
  themeSource: "system",
  on: noop,
  once: noop,
  off: noop,
  removeListener: noop
};
const screen = {
  getPrimaryDisplay: () => ({
    id: 0,
    bounds: { x: 0, y: 0, width: 0, height: 0 }
  }),
  getAllDisplays: () => [],
  getCursorScreenPoint: () => ({ x: 0, y: 0 }),
  on: noop,
  off: noop,
  removeListener: noop
};
const Menu = {
  buildFromTemplate: () => ({}),
  setApplicationMenu: noop,
  getApplicationMenu: () => null
};
class MenuItem {
}
class Tray {
  destroy() {
  }
  setToolTip() {
  }
  setContextMenu() {
  }
  on() {
    return this;
  }
}
class Notification {
  static isSupported() {
    return false;
  }
  show() {
  }
  close() {
  }
  on() {
    return this;
  }
}
const globalShortcut = {
  register: noopFalse,
  registerAll: noop,
  isRegistered: noopFalse,
  unregister: noop,
  unregisterAll: noop
};
const safeStorage = {
  isEncryptionAvailable: noopFalse,
  encryptString: (plainText) => new TextEncoder().encode(plainText),
  decryptString: (encrypted) => new TextDecoder().decode(encrypted)
};
const powerMonitor = {
  on: noop,
  once: noop,
  off: noop,
  removeListener: noop
};
const net = {
  fetch: (input, init) => globalThis.fetch(input, init)
};
const electronStub = {
  app,
  ipcMain,
  ipcRenderer,
  contextBridge,
  webFrame,
  session,
  protocol,
  webContents,
  BrowserWindow,
  shell,
  dialog,
  clipboard,
  nativeImage,
  nativeTheme,
  screen,
  Menu,
  MenuItem,
  Tray,
  Notification,
  globalShortcut,
  safeStorage,
  powerMonitor,
  net
};
var electron_headless_default = electronStub;
export {
  BrowserWindow,
  Menu,
  MenuItem,
  Notification,
  Tray,
  app,
  clipboard,
  contextBridge,
  electron_headless_default as default,
  dialog,
  globalShortcut,
  ipcMain,
  ipcRenderer,
  nativeImage,
  nativeTheme,
  net,
  powerMonitor,
  protocol,
  safeStorage,
  screen,
  session,
  shell,
  webContents,
  webFrame
};
