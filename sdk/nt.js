import { clovernt } from "./runtime.js";
const nt = new Proxy({}, {
  get(_target, property) {
    const client = clovernt.nt;
    const value = client[property];
    return typeof value === "function" ? value.bind(client) : value;
  }
});
export {
  nt
};
