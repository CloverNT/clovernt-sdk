const TRUSTED_ORIGIN = "app://.";
function isTrustedOrigin(origin) {
  return origin === TRUSTED_ORIGIN;
}
export {
  TRUSTED_ORIGIN,
  isTrustedOrigin
};
