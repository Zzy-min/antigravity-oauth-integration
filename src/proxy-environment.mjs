// Node's built-in proxy support is deliberately opt-in. Keep the same
// contract when installing an HTTP/1.1 dispatcher: merely inheriting
// HTTP(S)_PROXY from a shell must not silently reroute traffic.
// `--use-env-proxy` is allowed in NODE_OPTIONS on supported Node releases;
// process.execArgv covers the equivalent direct command-line form.
export function environmentProxyOptedIn(
  environment = process.env,
  execArgv = process.execArgv,
) {
  if (Array.isArray(execArgv) && execArgv.includes("--use-env-proxy")) return true;
  if (/(^|\s)--use-env-proxy(?:\s|$)/.test(String(environment.NODE_OPTIONS || ""))) {
    return true;
  }
  return environment.NODE_USE_ENV_PROXY === "1";
}

// Match EnvHttpProxyAgent's precedence exactly: a present lowercase value,
// including an empty string, overrides its uppercase counterpart.
export function environmentHttpProxyConfigured(
  environment = process.env,
  execArgv = process.execArgv,
) {
  if (!environmentProxyOptedIn(environment, execArgv)) return false;
  const httpProxy = environment.http_proxy ?? environment.HTTP_PROXY;
  const httpsProxy = environment.https_proxy ?? environment.HTTPS_PROXY;
  return Boolean(httpProxy || httpsProxy);
}