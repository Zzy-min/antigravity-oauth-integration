# Antigravity Integration for Codex

A self-contained Antigravity — Google Cloud Code Assist (CCA) — integration for
AI coding clients. It handles the full lifecycle of connecting an external
agent to Antigravity's model API with OAuth:

- **OAuth onboarding** — device/browser flow, PKCE, bundled public
  installed-app client credentials with env override.
- **Token sessions** — atomic, permission-protected token storage; refresh;
  revocation tombstones; retry-aware refresh with `Retry-After` support.
- **Project provisioning** — Cloud project selection and `x-goog-user-project`
 -free project plumbing.
- **Request shaping** — CCA-wire-compatible message shaping (no
  `thinkingConfig`, real IDE user-agent).
- **Streaming gateway** — a forwarder that terminates OAuth, shapes the
  request, and streams Antigravity responses back.

This repository is a focused extraction of the Antigravity side of the
[codex-router](https://github.com/duolahypercho/codex-router) project. It keeps
only the modules and behavior specific to the Antigravity integration, with the
shared plumbing they depend on, so it can be read, tested, and reused on its
own.

## Layout

```
src/
  antigravity-oauth-constants.mjs  Client id/secret defaults, env override
  antigravity-oauth-onboarding.mjs  OAuth onboarding (PKCE, browser loopback)
  antigravity-oauth-session.mjs     Token persistence + refresh + lock
  antigravity-oauth-status.mjs      Token status and protection checks
  antigravity-project.mjs           Project provisioning
  antigravity-oauth-shape.mjs       CCA-wire request shaping
  antigravity-oauth-forwarder.mjs   Streaming gateway
test/                               Node test suite (node --test)
config/antigravity/                 Default provider configuration
```

## Requirements

- Node.js >= 22.19
- npm

## Install

```bash
npm install
```

## Test

```bash
npm test
```

## License

MIT — see [LICENSE](./LICENSE). This module is derived from
[codex-router](https://github.com/duolahypercho/codex-router), which is MIT
licensed, and retains its copyright notice (see NOTICE.md).