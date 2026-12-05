function tryGetRendererUi() {
  const g = globalThis;
  if (!g.clovernt || g.clovernt.env?.hasUI === false) {
    return void 0;
  }
  return g.clovernt.ui;
}
function registerSettingsPage(config) {
  const ui = tryGetRendererUi();
  if (!ui || typeof ui.registerSettingsPage !== "function") {
    return () => {
    };
  }
  return ui.registerSettingsPage(config);
}
function unregisterSettingsPage(id) {
  const ui = tryGetRendererUi();
  if (!ui || typeof ui.unregisterSettingsPage !== "function") {
    return false;
  }
  return ui.unregisterSettingsPage(id);
}
function openCloverSettings(target) {
  const ui = tryGetRendererUi();
  if (!ui || typeof ui.openSettings !== "function") {
    return false;
  }
  return ui.openSettings(target);
}
export {
  openCloverSettings,
  registerSettingsPage,
  unregisterSettingsPage
};
