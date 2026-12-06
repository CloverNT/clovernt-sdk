import { clovernt } from "../runtime.js";
const packet = new Proxy({}, {
  get(_target, property) {
    const target = clovernt.packet;
    const value = target[property];
    return typeof value === "function" ? value.bind(target) : value;
  }
});
function ready() {
  return clovernt.packet.ready();
}
function guardAvailable() {
  return clovernt.packet.guardAvailable();
}
function lockedFamilies() {
  return clovernt.packet.lockedFamilies();
}
function packetLocked() {
  return clovernt.packet.packetLocked();
}
function credentialLocked() {
  return clovernt.packet.credentialLocked();
}
function patchGuardState() {
  return clovernt.packet.patchGuardState();
}
function patchGuardActive() {
  return clovernt.packet.patchGuardActive();
}
function patchGuardEnabledNext() {
  return clovernt.packet.patchGuardEnabledNext();
}
function patchGuardRestartPending() {
  return clovernt.packet.patchGuardRestartPending();
}
function credential() {
  return clovernt.packet.credential();
}
function send(command, body) {
  return clovernt.packet.send(command, body);
}
function call(command, body, timeoutMs) {
  return clovernt.packet.call(command, body, timeoutMs);
}
function receive(command, timeoutMs) {
  return clovernt.packet.receive(command, timeoutMs);
}
function receiveSeq(seq, timeoutMs) {
  return clovernt.packet.receiveSeq(seq, timeoutMs);
}
var packet_default = packet;
export {
  call,
  credential,
  credentialLocked,
  packet_default as default,
  guardAvailable,
  lockedFamilies,
  packet,
  packetLocked,
  patchGuardActive,
  patchGuardEnabledNext,
  patchGuardRestartPending,
  patchGuardState,
  ready,
  receive,
  receiveSeq,
  send
};
