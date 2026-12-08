import { nt } from "../nt.js";
export * from "../nt.js";
function domainProxy(key) {
  return new Proxy({}, {
    get(_target, property) {
      const sub = nt[key];
      const value = sub[property];
      return typeof value === "function" ? value.bind(sub) : value;
    }
  });
}
function isReady() {
  return nt.isReady();
}
function invokeKernel(serviceName, methodName, argsJson) {
  return nt.invokeKernel(serviceName, methodName, argsJson);
}
function callWrapperService(serviceGetter, methodName, args) {
  return nt.callWrapperService(serviceGetter, methodName, args);
}
const auth = domainProxy("auth");
const ticket = domainProxy("ticket");
const msg = domainProxy("msg");
const richMedia = domainProxy("richMedia");
const group = domainProxy("group");
const friend = domainProxy("friend");
const friends = domainProxy("friends");
const file = domainProxy("file");
const user = domainProxy("user");
const profile = domainProxy("profile");
const onlineStatus = domainProxy("onlineStatus");
const recent = domainProxy("recent");
const avatar = domainProxy("avatar");
const emoji = domainProxy("emoji");
const search = domainProxy("search");
const collection = domainProxy("collection");
const album = domainProxy("album");
const fileAssistant = domainProxy("fileAssistant");
const flashTransfer = domainProxy("flashTransfer");
const setting = domainProxy("setting");
const storage = domainProxy("storage");
const robot = domainProxy("robot");
const guild = domainProxy("guild");
const vas = domainProxy("vas");
const system = domainProxy("system");
var nt_default = nt;
export {
  album,
  auth,
  avatar,
  callWrapperService,
  collection,
  nt_default as default,
  emoji,
  file,
  fileAssistant,
  flashTransfer,
  friend,
  friends,
  group,
  guild,
  invokeKernel,
  isReady,
  msg,
  onlineStatus,
  profile,
  recent,
  richMedia,
  robot,
  search,
  setting,
  storage,
  system,
  ticket,
  user,
  vas
};
