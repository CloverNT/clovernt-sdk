import { clovernt } from "../runtime.js";
function storage(pluginName) {
  return pluginName === void 0 ? clovernt.storage() : clovernt.storage(pluginName);
}
const config = (pluginNameOrDefaults, defaults) => {
  if (typeof pluginNameOrDefaults === "string") {
    return clovernt.config(pluginNameOrDefaults, defaults);
  }
  if (pluginNameOrDefaults !== void 0) {
    return clovernt.config(pluginNameOrDefaults);
  }
  return clovernt.config();
};
const storageApi = { storage, config };
var storage_default = storageApi;
export {
  config,
  storage_default as default,
  storage
};
