# setup

The standard hardened pool as **one import**. Zero configuration, no build
step. One file: [`setup.js`](setup.js).

Part of [nostr-client](https://github.com/nostr-client) — a modular, composable
nostr client where each repo does one thing.

**Live demo:** https://nostr-client.github.io/setup/

## Use

```html
<script type="module">
  await import('https://nostr-client.github.io/setup/setup.js')
  // …then import components as usual — defaultPool() picks up the pool
  await import('https://nostr-client.github.io/login/login.js')
  await import('https://nostr-client.github.io/feed/feed.js')
</script>
```

Or grab the composed pool directly:

```js
const { pool } = await import('https://nostr-client.github.io/setup/setup.js')
```

## What it composes

Equivalent to the block every composed page used to hand-roll:

```js
globalThis.__nostrClientPool = withCache(withVerify(new Pool()))
applySavedRelays()
```

- **[verify](https://github.com/nostr-client/verify)** (inner) — events
  forged by a malicious relay are dropped
- **[cache](https://github.com/nostr-client/cache)** (outer) — only verified
  events are ever stored; reads paint instantly from IndexedDB and refresh
  in the background
- **[relay-manager](https://github.com/nostr-client/relay-manager)** — the
  user's saved relay choices apply before anything subscribes

## Semantics

- **Idempotent** — importing twice is harmless; the pool is composed once.
- **Respectful** — if the page already assigned
  `globalThis.__nostrClientPool`, that pool is kept untouched (only saved
  relays are still applied). Pages that want a different stack keep
  composing by hand; this module is convention, not policy.
- **Import order matters** — import setup **before** any component, so the
  first `defaultPool()` call finds the composed pool. Dynamic `await import`
  (as above) guarantees this; static imports would hoist.

## License

AGPL-3.0-or-later
