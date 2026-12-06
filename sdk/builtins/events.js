import { EventPriority } from "../events.js";
import { clovernt } from "../runtime.js";
export * from "../events.js";
const events = new Proxy({}, {
  get(_target, property) {
    const bus = clovernt.events;
    const value = bus[property];
    return typeof value === "function" ? value.bind(bus) : value;
  }
});
const on = ((...args) => clovernt.events.on(...args));
const once = ((...args) => clovernt.events.once(...args));
const monitor = ((...args) => clovernt.events.monitor(...args));
function off(id) {
  return clovernt.events.off(id);
}
const emit = (...args) => clovernt.events.emit(...args);
var events_default = events;
export {
  EventPriority,
  events_default as default,
  emit,
  events,
  monitor,
  off,
  on,
  once
};
