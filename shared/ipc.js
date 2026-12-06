const Channel = {
  GetRuntimeInfo: "clovernt:ui:get-runtime-info",
  GetAboutAssets: "clovernt:ui:get-about-assets",
  GetPlugins: "clovernt:ui:get-plugins",
  PluginAction: "clovernt:ui:plugin-action",
  OpenTarget: "clovernt:ui:open-target",
  EnsureWindowSize: "clovernt:ui:ensure-window-size",
  GetGuard: "clovernt:ui:get-guard",
  SetGuard: "clovernt:ui:set-guard",
  GetFonts: "clovernt:ui:get-fonts",
  SetFonts: "clovernt:ui:set-fonts",
  ListSystemFonts: "clovernt:ui:list-system-fonts",
  PluginsChanged: "clovernt:ui:plugins-changed",
  GuardChanged: "clovernt:ui:guard-changed",
  FontsChanged: "clovernt:ui:fonts-changed",
  // Cross-plugin / mixed-plugin C++ <-> JS Bridge gateway
  BridgeInvoke: "clovernt:bridge:invoke",
  BridgeInvokeWire: "clovernt:bridge:invoke-wire",
  BridgeSubscribe: "clovernt:bridge:subscribe",
  BridgeUnsubscribe: "clovernt:bridge:unsubscribe",
  BridgeStreamBatch: "clovernt:bridge:stream-batch",
  // Handled by the native runtime / framework main.
  Log: "clovernt:log",
  PreloadEntries: "clovernt:preload-entries",
  RendererEntries: "clovernt:renderer-entries",
  RendererPluginUpdate: "clovernt:renderer-plugin-update"
};
export {
  Channel
};
