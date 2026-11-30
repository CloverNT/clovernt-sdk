const IPC_REMOTE_PREFIX = /^Error invoking remote method '[^']+':\s*/;
const ERROR_CLASS_PREFIX = /^(TypeError|RangeError|SyntaxError|ReferenceError|URIError|EvalError|AggregateError|Error):\s*(\S.*)$/s;
function stripErrorPrefixes(raw) {
  let text = raw.trimStart();
  let kind;
  for (; ; ) {
    const ipcMatch = IPC_REMOTE_PREFIX.exec(text);
    if (ipcMatch) {
      text = text.slice(ipcMatch[0].length).trimStart();
      continue;
    }
    const errMatch = ERROR_CLASS_PREFIX.exec(text);
    if (errMatch) {
      if (kind === void 0 && errMatch[1] !== "Error") {
        kind = errMatch[1];
      }
      text = errMatch[2].trimStart();
      continue;
    }
    break;
  }
  return { kind, message: text || raw };
}
function errorMessage(error) {
  if (error instanceof Error) {
    return stripErrorPrefixes(error.message || error.name).message;
  }
  if (error !== null && typeof error === "object" && typeof error.message === "string") {
    return stripErrorPrefixes(error.message).message;
  }
  return stripErrorPrefixes(String(error)).message;
}
function unwrapError(error) {
  let raw;
  if (error instanceof Error) {
    raw = error.message;
  } else if (error !== null && typeof error === "object" && typeof error.message === "string") {
    raw = error.message;
  } else {
    raw = String(error);
  }
  const { kind, message } = stripErrorPrefixes(raw);
  if (error instanceof Error && error.message === message && (kind === void 0 || error.name === kind)) {
    return error;
  }
  const effectiveKind = kind ?? (error instanceof Error ? error.name : void 0);
  switch (effectiveKind) {
    case "TypeError":
      return new TypeError(message);
    case "RangeError":
      return new RangeError(message);
    case "SyntaxError":
      return new SyntaxError(message);
    case "ReferenceError":
      return new ReferenceError(message);
    case "URIError":
      return new URIError(message);
    case "EvalError":
      return new EvalError(message);
    default:
      return new Error(message);
  }
}
export {
  errorMessage,
  unwrapError
};
