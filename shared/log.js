const LogLevel = {
  Debug: 0,
  Info: 1,
  Warning: 2,
  Error: 3,
  Fatal: 4
};
function makeLogger(sink, scope) {
  return {
    debug: (message) => sink(LogLevel.Debug, scope, message),
    info: (message) => sink(LogLevel.Info, scope, message),
    warn: (message) => sink(LogLevel.Warning, scope, message),
    error: (message) => sink(LogLevel.Error, scope, message),
    fatal: (message) => sink(LogLevel.Fatal, scope, message)
  };
}
export {
  LogLevel,
  makeLogger
};
