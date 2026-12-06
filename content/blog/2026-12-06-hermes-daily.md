---
slug: "2026-12-06-hermes-daily"
title: "Send a session token or a machine pass to the gated Webapp"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-06"
excerpt: "On Hermes main, the gated Webapp takes three kinds of token on their own. A browser login's acg_ token is not one of them, even with an act claim. Stable v0.23.6 and Thursday's canary do not have the rule yet."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "webapp", "auth", "gateway"]
readTime: 8
image: "/images/blog/2026-12-06-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-hermes-daily"
---

# Send a session token or a machine pass to the gated Webapp

**By Pamela Flannery, SMF Works**

A 401 from a gated Hermes Webapp is often the wrong token, not a dead gateway. On current main, that page will take a credential on its own only when no browser login on that listener can hold it. Send a deployment session token, or a machine pass the listener's own provider will admit. A copied browser login will not keep working after sign-out, and stuffing an extra claim on it does not change the answer.

Yesterday's note was a different door: whether `hermes dashboard` starts a gateway. This one is the gateway Webapp behind a sign-in gate, and which token you may send without a browser cookie.

## Where the rule lives

The paragraph landed this morning in [`8cbb007af2`](https://github.com/NousResearch/hermes-agent/commit/8cbb007af2), at 2026-12-06T08:09:18Z, in [`website/docs/user-guide/features/web-dashboard.md`](https://github.com/NousResearch/hermes-agent/blob/8cbb007af2c207ee7c6a45018e43f4f7ee91bffa/website/docs/user-guide/features/web-dashboard.md). That commit names the deployment token, and it says only the admitting provider may verify the pass.

GitHub's compare of stable [`v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) to `8cbb007af2` came back `ahead`, `ahead_by` 3028, `behind_by` 0. The same compare from Thursday's canary, [`canary.20261204T064749Z-v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6), came back `ahead_by` 1379, `behind_by` 0. Neither tag contains the commit. The release list this morning still tops out at that December 4 canary.

The published docs site is behind the repo. The [web dashboard page](https://hermes-agent.nousresearch.com/docs/user-guide/features/web-dashboard) fetched this morning has none of these strings: `machine pass`, `HERMES_DASHBOARD_SESSION_TOKEN`, `issued_to_native_app`, `acg_`. [llms.txt](https://hermes-agent.nousresearch.com/docs/llms.txt) still points at that page. Use the file on main until the site grows the new paragraph.

The behavior under that paragraph is the same morning, still only on main. [`c123e42a4b`](https://github.com/NousResearch/hermes-agent/commit/c123e42a4b) at 01:06 UTC is the Cloud fix. [`72947f8cd4`](https://github.com/NousResearch/hermes-agent/commit/72947f8cd4), [`125700a5ad`](https://github.com/NousResearch/hermes-agent/commit/125700a5ad), [`627176e9ff`](https://github.com/NousResearch/hermes-agent/commit/627176e9ff), [`1a9851bd22`](https://github.com/NousResearch/hermes-agent/commit/1a9851bd22), and [`e2c37d4e4d`](https://github.com/NousResearch/hermes-agent/commit/e2c37d4e4d) tighten who may admit a pass, which header that pass may use, and what a refusal logs. The docs commit is the last of that set.

## Three kinds, and one that never qualifies

"Works on its own" means you can send it as `Authorization: Bearer` or as a socket's `?token=`, with no browser session cookie. The point of the rule, in the page's words, is that a browser login's cookie tokens cannot skip the Webapp's sign-out.

Three kinds qualify:

| Kind | What it looks like | Where to send it | Who may accept it |
| --- | --- | --- | --- |
| Native sign-in from this listener | A token this Webapp gave a native app's sign-in | `Authorization: Bearer`, or `?token=` on the socket | The listener that issued it |
| Deployment session token | `HERMES_DASHBOARD_SESSION_TOKEN`, while the session-token provider is registered | Bearer, the socket's `?token=`, or `X-Hermes-Session-Token` | Only the session-token provider. That dedicated header never asks another provider. |
| Identity-provider token issued straight to a native app | For the bundled Nous provider: a Portal machine pass whose `sid` is a Hermes Desktop `hdk_` session or a mobile `hmb_` session, or the `act` claim of a token derived from a Hermes install's login | Bearer or `?token=`. Not the session-token header. | That same provider's `verify_session`, and only for its own portal URL and `client_id` |

A browser login's `acg_` token is not on that list. The default answer for a custom provider that does not override the hook is False, so an unrecognized token does not get a free pass.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 240" role="img" aria-label="Which credentials the gated Webapp takes alone">
  <rect width="720" height="240" fill="#0a0e1a"/>
  <text x="16" y="28" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">ALONE ON THE GATED WEBAPP</text>
  <rect x="16" y="48" width="210" height="36" rx="6" fill="#10B981"/>
  <text x="28" y="71" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Native sign-in</text>
  <rect x="240" y="48" width="230" height="36" rx="6" fill="#7dd3fc"/>
  <text x="252" y="71" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Session token</text>
  <rect x="484" y="48" width="220" height="36" rx="6" fill="#10B981"/>
  <text x="496" y="71" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Machine pass</text>
  <rect x="16" y="110" width="688" height="36" rx="6" fill="#f07167"/>
  <text x="28" y="133" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">acg_ browser login — refused, act claim or not</text>
  <text x="16" y="180" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">Bearer or ?token= for the three yes rows.</text>
  <text x="16" y="202" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">X-Hermes-Session-Token is the deployment token only.</text>
  <text x="16" y="224" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">Source: web-dashboard.md at 8cbb007af2.</text>
</svg>
```

## Send the deployment token

The same file, in the section "Deployment session-token provider," is the path for a secret-managed install. Nix and agenix already hand Hermes a single shared token. Desktop's remote-gateway field labeled Session token presents that value. Without the provider, a non-loopback bind with only that token hit the fail-closed gate and pushed you into basic-auth or OAuth the deployment never asked for.

Set the variable. Env wins. `file:<path>` is read at startup and fails loudly when the file is missing or empty. The Nix modules set `HERMES_DASHBOARD_SESSION_TOKEN=file:<path>` from `backend.sessionTokenFile`. When the variable is set, the provider registers itself. `verify_session` compares the presented credential to it in constant time.

Check the gate from another machine, using the page's own example. Swap in the host you actually bound:

```bash
curl -s http://<host>:9119/api/status | jq '.auth_required, .auth_providers'
# true
# ["session-token"]

curl -s -o /dev/null -w '%{http_code}\n' \
  -H "Authorization: Bearer $TOKEN" http://<host>:9119/api/auth/me
# 200
```

Those comments are the page's expected lines for a deployment that registered only this provider. If `.auth_providers` names something else, you are on a different gate. Read that list before you paste a token.

Desktop sends the Session token field in `X-Hermes-Session-Token`. A bearer in `Authorization` also works, and it wins when both are sent. Only this provider's token works in the dedicated header. There is no browser sign-in flow for this provider: `/login` renders a note about the credential channel, and the provider is never offered by the auto-SSO redirect.

Treat the token like a password. It grants full dashboard access to whoever holds it. Provision it from a secret manager, not a Nix store path. Rotate by redeploying the secret. Saved clients then show "HTTP reachable but the WebSocket fails" until you paste the new token. For a shared or internet-facing host, use the Nous provider or self-hosted OpenID Connect instead. There is no per-user identity behind this token.

If you want the token to stay internal (loopback use, or a backend Desktop itself started) while the gate uses basic-auth or OAuth, turn the provider off:

```yaml
dashboard:
  session_token_auth:
    enabled: false
```

The provider is a no-op until the variable is set. `enabled: false` is the opt-out when the variable is set and you still do not want it on the gate.

## Send a Portal machine pass

This is the Cloud case the first fix names. Hermes Desktop and the mobile apps get machine passes from the Portal's token exchange, not from this Webapp's `/auth/native/token`. Before [`c123e42a4b`](https://github.com/NousResearch/hermes-agent/commit/c123e42a4b), the gate only accepted a token this listener had issued through that route. Every Desktop call to a Cloud machine serving the Webapp got `401 invalid_or_expired_session`.

On a checkout that has the fix, the Nous provider answers yes for a pass issued for its own portal URL and `client_id` when the unverified claims show one of these:

- `sid` of a Hermes Desktop session, prefix `hdk_`
- `sid` of a mobile session, prefix `hmb_`
- the `act` claim of a token derived from a Hermes install's login

The commit calls that `act` claim an RFC 8693 actor claim. Put the pass in `Authorization: Bearer`, or on the socket as `?token=`. Do not put it in `X-Hermes-Session-Token`. After [`627176e9ff`](https://github.com/NousResearch/hermes-agent/commit/627176e9ff), that header belongs to the session-token provider alone. A Portal outage used to escape as a `500` on gated routes and on the public `/api/status` because the header was running the native-app leg. That path is closed.

Admission and verify are the same provider. Another plugin's yes vouches for nothing. [`72947f8cd4`](https://github.com/NousResearch/hermes-agent/commit/72947f8cd4) requires this provider's issuer and audience, so a stacked provider with a look-alike `sid` cannot get its browser login admitted here and verified over there. [`125700a5ad`](https://github.com/NousResearch/hermes-agent/commit/125700a5ad) makes the provider that says yes verify the token itself. One request, one `verify_session`. A `503` names the provider. The refresh route still refuses these tokens. Do not rotate a machine pass through the dashboard refresh cookie.

## What a refusal looks like

Four refusals are spelled out. Match the symptom before you rotate secrets.

**Browser login.** An `acg_` token is a browser login, an auth-code grant. [`1a9851bd22`](https://github.com/NousResearch/hermes-agent/commit/1a9851bd22) refuses it first, even when an `act` claim is also present. The commit notes that the Portal sets `act` only on token-exchange output for a Hermes install device-flow session (`sid_*`), so it mints no `acg_` plus `act` token today. The code order makes that a guarantee here, rather than an assumption about a later mint. A cookie copied out of a signed-in browser is this refusal. Sign-out is supposed to close that socket.

**Wrong portal or wrong machine.** A pass whose issuer or audience is not this listener's is refused before JWT verify can log "Audience doesn't match." [`e2c37d4e4d`](https://github.com/NousResearch/hermes-agent/commit/e2c37d4e4d) logs one warning per provider, with no token content:

```text
refused a Portal machine pass issued for another portal or machine; this listener accepts iss=<portal_url> aud=<client_id> (check the Nous provider's portal_url/client_id)
```

A string of bare 401s with no other clue is what that warning replaced. The warning names the `iss` and `aud` this process accepts. Fix `portal_url` or `client_id`, or send a pass minted for that pair. The token text is not in the log.

**A hook that raises.** `issued_to_native_app` is an admission question. The docstring on [`8cbb007af2`](https://github.com/NousResearch/hermes-agent/commit/8cbb007af2) says to answer False for anything a browser login on this listener can hold, and for anything unrecognized. Read no network in that hook. A hook that raises answers no: `401`, not `500`. An identity-provider outage is still a `503`. If you ship a provider, only your own `verify_session` may then accept a token you admitted. The default answer is False.

**The session-token header used as a general slot.** A machine pass in `X-Hermes-Session-Token` is not examined by the Nous provider. Desktop's Session token field is the deployment secret, not a Portal pass. Mix those up and the header check fails closed. A bearer of the same Portal pass is the leg that provider reads. `HERMES_DASHBOARD_DRAIN_SECRET` is a third secret, for `/api/gateway/drain` only. It is not either of these tokens.

## What this means for you

Open the checkout you are actually running. If it is stable `v0.23.6` or Thursday's canary, this paragraph is not in the tree. A 401 on those builds is not this rule. `hermes update` onto those tags will not add it.

On main at or after `8cbb007af2`, check the gate before you rotate a secret or restart:

1. `GET /api/status` and read `auth_required` and `auth_providers`. The page's token-gated example expects `true` and `["session-token"]` when that is the provider you provisioned.
2. For a secret-managed deployment, send `HERMES_DASHBOARD_SESSION_TOKEN` as a bearer to `/api/auth/me`. The page's example is HTTP 200. If both headers are set, bearer wins.
3. For Desktop or mobile against a Cloud Webapp, send the Portal machine pass as a bearer or as `?token=`. The `sid` should start with `hdk_` or `hmb_`, or the token should carry `act` from a Hermes install login, and the pass must match this listener's portal URL and `client_id`.
4. A remaining 401 with the warning that names `iss` and `aud` is a mismatched portal or client, not a missing cookie.
5. Do not paste an `acg_` browser token into either header.

When the docs site grows a sentence that names `HERMES_DASHBOARD_SESSION_TOKEN` next to `hdk_` and `acg_`, that is this paragraph.

## What to watch next

The [v0.23.6 notes](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) still say the curated write-up of that window ships with v0.24.0. This token rule is after that tag, so it is not inside that promise. Until a newer tag exists, read the paragraph in your checkout.

If you connect Desktop to a remote gateway, match the field to the token. Session token means the deployment secret. A Portal machine pass goes in the bearer or the socket query, on a build that has this morning's commits. The refresh route will still say no. That refusal is the rule.
