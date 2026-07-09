/**
 * setup.js — the standard hardened pool, as one import. No build step.
 *
 * Part of https://github.com/nostr-client — one repo, one thing.
 * License: AGPL-3.0-or-later
 *
 * Every composed page used to hand-roll the same block: wrap a Pool in
 * verify and cache, assign globalThis.__nostrClientPool, apply the user's
 * saved relays. This module IS that block. Import it before any component:
 *
 *   await import('https://nostr-client.github.io/setup/setup.js')
 *
 * or grab the composed pool directly:
 *
 *   const { pool } = await import('https://nostr-client.github.io/setup/setup.js')
 *
 * What you get:
 *   - verify (inner): events forged by a malicious relay are dropped
 *   - cache (outer): only verified events are ever stored; reads paint
 *     instantly from IndexedDB and refresh in the background
 *   - relay-manager: the user's saved relay choices apply before anything
 *     subscribes
 *
 * Idempotent and respectful: if the page already assigned
 * globalThis.__nostrClientPool, that pool is kept untouched — only the
 * saved relays are still applied. Pages that want a different stack just
 * keep composing by hand; this module is convention, not policy.
 */

import { Pool } from 'https://nostr-client.github.io/pool/pool.js'
import { withVerify } from 'https://nostr-client.github.io/verify/verify.js'
import { withCache } from 'https://nostr-client.github.io/cache/cache.js'
import { applySavedRelays } from 'https://nostr-client.github.io/relay-manager/relay-manager.js'

// verify inside, cache outside: only verified events are ever stored
export const pool = (globalThis.__nostrClientPool ??= withCache(withVerify(new Pool())))

applySavedRelays()
