import { clovernt } from "../runtime.js";
const bridge = new Proxy({}, {
  get(_target, property) {
    const target = clovernt.bridge;
    const value = target[property];
    return typeof value === "function" ? value.bind(target) : value;
  }
});
function expose(name, value, options) {
  clovernt.bridge.expose(name, value, options);
}
function unexpose(name) {
  return clovernt.bridge.unexpose(name);
}
function has(name) {
  return clovernt.bridge.has(name);
}
function get(name) {
  return clovernt.bridge.get(name);
}
function handle(name, callback, options) {
  return clovernt.bridge.handle(name, callback, options);
}
function unhandle(idOrName) {
  return clovernt.bridge.unhandle(idOrName);
}
function call(name, ...args) {
  return clovernt.bridge.call(name, ...args);
}
function callSync(name, ...args) {
  return clovernt.bridge.callSync(name, ...args);
}
function callWire(name, frame) {
  return clovernt.bridge.callWire(name, frame);
}
function callWireSync(name, frame) {
  return clovernt.bridge.callWireSync(name, frame);
}
function createStream(name, options) {
  clovernt.bridge.createStream(name, options);
}
function pushStream(name, item) {
  clovernt.bridge.pushStream(name, item);
}
function closeStream(name) {
  return clovernt.bridge.closeStream(name);
}
function subscribe(name, onBatch) {
  return clovernt.bridge.subscribe(name, onBatch);
}
function unsubscribe(id) {
  return clovernt.bridge.unsubscribe(id);
}
function sharedMemory(name, byteLength, options) {
  return clovernt.bridge.sharedMemory(name, byteLength, options);
}
function peer(pluginName) {
  return clovernt.bridge.peer(pluginName);
}
var bridge_default = bridge;
export {
  bridge,
  call,
  callSync,
  callWire,
  callWireSync,
  closeStream,
  createStream,
  bridge_default as default,
  expose,
  get,
  handle,
  has,
  peer,
  pushStream,
  sharedMemory,
  subscribe,
  unexpose,
  unhandle,
  unsubscribe
};
