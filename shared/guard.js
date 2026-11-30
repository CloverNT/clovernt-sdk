const GuardFamily = {
  Packet: 1,
  Credential: 2,
  PatchGuard: 4,
  Api: 3,
  All: 7
};
const PATCHGUARD_NEXT_BIT = 8;
const PatchGuardBit = {
  Active: 1,
  Enabled: 2
};
function patchGuardState(lockedMask) {
  return lockedMask >>> 2 & 3;
}
function isPatchGuardActive(lockedMask) {
  return (patchGuardState(lockedMask) & PatchGuardBit.Active) !== 0;
}
function isPatchGuardEnabledNext(lockedMask) {
  return (patchGuardState(lockedMask) & PatchGuardBit.Enabled) !== 0;
}
function isPatchGuardRestartPending(lockedMask) {
  return isPatchGuardActive(lockedMask) !== isPatchGuardEnabledNext(lockedMask);
}
const GuardStatus = {
  Ok: 0,
  DeniedCaller: 1,
  DeniedUser: 2,
  Invalid: 3,
  Busy: 4,
  WrongThread: 5,
  PersistFailed: 6,
  DatTooNew: 7,
  Unavailable: 8,
  MissingApi: -1
};
export {
  GuardFamily,
  GuardStatus,
  PATCHGUARD_NEXT_BIT,
  PatchGuardBit,
  isPatchGuardActive,
  isPatchGuardEnabledNext,
  isPatchGuardRestartPending,
  patchGuardState
};
