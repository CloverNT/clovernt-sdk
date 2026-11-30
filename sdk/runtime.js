function runtime() {
  const api = globalThis.clovernt;
  if (!api) {
    throw new Error("@clovernt/sdk: the CloverNT runtime is not available (the `clovernt` global is missing)");
  }
  return api;
}
function proxy() {
  return new Proxy({}, {
    get: (_target, property) => runtime()[property]
  });
}
const clovernt = proxy();
const cloverntRenderer = proxy();
export {
  clovernt,
  cloverntRenderer
};
