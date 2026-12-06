const TRUSTED_ORIGIN = "app://.";
const CLOVER_SCHEME = "clover";
const CLOVER_PROTOCOL_PREFIX = `${CLOVER_SCHEME}://`;
function isTrustedOrigin(origin) {
  if (origin === TRUSTED_ORIGIN) {
    return true;
  }
  return typeof origin === "string" && origin.startsWith(CLOVER_PROTOCOL_PREFIX);
}
export {
  CLOVER_PROTOCOL_PREFIX,
  CLOVER_SCHEME,
  TRUSTED_ORIGIN,
  isTrustedOrigin
};
