import { cloverntRenderer } from "./runtime.js";
function registerSettingsPage(config) {
  return cloverntRenderer.ui.registerSettingsPage(config);
}
function unregisterSettingsPage(id) {
  return cloverntRenderer.ui.unregisterSettingsPage(id);
}
function openCloverSettings(target) {
  return cloverntRenderer.ui.openSettings(target);
}
export {
  openCloverSettings,
  registerSettingsPage,
  unregisterSettingsPage
};
