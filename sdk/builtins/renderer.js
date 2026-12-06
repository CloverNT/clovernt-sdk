import { cloverntRenderer } from "../runtime.js";
import { openCloverSettings, registerSettingsPage, unregisterSettingsPage } from "../settings.js";
function subProxy(select) {
  return new Proxy({}, {
    get(_target, property) {
      const obj = select();
      if (!obj) {
        return;
      }
      const value = obj[property];
      return typeof value === "function" ? value.bind(obj) : value;
    }
  });
}
const ui = subProxy(() => cloverntRenderer.ui);
const runtime = subProxy(() => cloverntRenderer.runtime);
const fonts = subProxy(() => cloverntRenderer.fonts);
const bridge = subProxy(() => cloverntRenderer.bridge);
function log(scope) {
  return cloverntRenderer.log(scope);
}
function invoke(channel, ...args) {
  return cloverntRenderer.invoke(channel, ...args);
}
function send(channel, ...args) {
  cloverntRenderer.send(channel, ...args);
}
function on(channel, listener) {
  return cloverntRenderer.on(channel, listener);
}
var renderer_default = cloverntRenderer;
export {
  bridge,
  cloverntRenderer,
  renderer_default as default,
  fonts,
  invoke,
  log,
  on,
  openCloverSettings,
  registerSettingsPage,
  runtime,
  send,
  ui,
  unregisterSettingsPage
};
