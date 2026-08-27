import os from "node:os";
import path from "node:path";

const supportedTargets = new Set(["codex"]);

export const TARGET = process.env.MODEL_ROUTER_TARGET || "codex";
if (!supportedTargets.has(TARGET)) {
  throw new Error(
    `MODEL_ROUTER_TARGET must be one of: ${[...supportedTargets].join(", ")}.`,
  );
}

function managedStateDir() {
  return (
    process.env.CODEX_ROUTER_STATE_DIR ||
    path.join(os.homedir(), ".codex", "codex-router")
  );
}

export const STATE_DIR = process.env.MODEL_ROUTER_STATE_DIR || managedStateDir();

function port(name, fallback) {
  const value = Number(process.env[name] || fallback);
  if (!Number.isInteger(value) || value < 1 || value > 65_535) {
    throw new Error(`${name} must be a TCP port between 1 and 65535.`);
  }
  return value;
}

// Keep the default in an unassigned IANA range. 4101-4104 are the registered
// BrlAPI ports on Linux; binding an HTTP service there makes xbrlapi wait for a
// protocol response during GNOME login.
export const DEFAULT_PORTS = Object.freeze({
  antigravityOauth: 4212,
});

export const PORTS = {
  antigravityOauth: port(
    "MODEL_ROUTER_ANTIGRAVITY_OAUTH_PORT",
    DEFAULT_PORTS.antigravityOauth,
  ),
};

export function loopback(portNumber, suffix = "") {
  return `http://127.0.0.1:${portNumber}${suffix}`;
}