# Open Metaverse Browser Compliance — HoloBall Arena

## Overview

HoloBall Arena follows the standards and architectural principles documented in the [Open Metaverse Browser Wiki](https://omb.wiki/), a knowledge base stewarded by the Metaverse Standards Forum. This ensures the arena is interoperable, portable, and compatible with the broader open spatial internet.

## Standards Compliance Matrix

### Identity / Authentication

| Principle | Implementation |
|---|---|
| User-owned identity | Nostr keypairs (NIP-07) — users own their keys |
| Portable identity | Same Nostr identity works across any compatible service |
| No platform lock-in | No proprietary account system; pure Nostr |
| Pet ownership | Tied to Nostr public key, verifiable on any relay |
| Battle history | Signed Nostr events, independently verifiable |

### Assets / Scene Formats

| Principle | Implementation |
|---|---|
| Open 3D formats | glTF/GLB for all 3D assets (HoloBalls, arena geometry) |
| Avatar interop | VRM format via Open Source Avatars protocol |
| Asset portability | Pet visual data stored as open genome format (JSON) |
| Scene description | Arena biomes defined in open JSON schema |
| No proprietary formats | All assets use web-standard formats |

### Networking / Real-time Sync

| Principle | Implementation |
|---|---|
| Open protocols | MVMF for real-time service communication |
| Decentralized persistence | Nostr for battle history, rankings, tournaments |
| Real-time state | RP1 Statabase for arena/battle state sync |
| Peer discovery | Spatial fabric proximity + Nostr relay discovery |
| Verifiable state | Deterministic RNG + signed Nostr events |

### Spatial Anchors / Mapping & Routing

| Principle | Implementation |
|---|---|
| Spatial addressing | Arenas have coordinates in RP1 spatial fabric |
| Discoverable | Arenas registered and findable on the fabric |
| Navigable | Users can navigate to arena coordinates |
| Anchored | Arena position persists during battle |
| Routable | Spectator links include spatial coordinates |

### Permissions & Safety

| Principle | Implementation |
|---|---|
| Consent-based interaction | Both players must accept battle challenge |
| Spectator permissions | Arena owner can set spectator access (open/invite) |
| Content safety | Pet designs validated against content guidelines |
| Blocking/muting | Users can block challengers |
| Age-appropriate | Battle content is non-violent (stylized energy effects) |

### Browser Model (Client/Runtime)

| Principle | Implementation |
|---|---|
| No installation required | Runs in RP1 metaverse browser, streamed on demand |
| Cross-device | VR, AR, desktop, mobile support |
| Progressive loading | Arena assets stream as materialization progresses |
| Lightweight client | Heavy computation on self-hosted server |

### Service Model (Hosted, Discoverable, Composable)

| Principle | Implementation |
|---|---|
| Self-hosted | Arena server runs on operator's infrastructure |
| Discoverable | Registered on RP1 spatial fabric, findable by users |
| Composable | NSOs can be used independently by other services |
| Open API | MVMF models documented and open |
| Modular | Battle engine (FabricPet) separate from arena (HoloBall) |

### State, Persistence, and Interoperability

| Principle | Implementation |
|---|---|
| User-owned data | Pet state on Nostr (user controls relays) |
| Portable state | Pet data format is open, works across services |
| Ephemeral + persistent | Arena state is ephemeral; battle results are persistent |
| Cross-service | Pets from FabricPet work in HoloBall Arena and vice versa |
| No vendor lock-in | All data formats and protocols are open |

## Interoperability Vision

### Pet Portability
A pet created in FabricPet should be usable in:
- HoloBall Arena (battle)
- Any other OMB-compliant pet service (social, exploration, etc.)
- Other metaverse platforms that support the open pet genome format

### Arena Composability
HoloBall Arena's NSOs can be consumed by:
- Other battle visualization services
- Tournament management platforms
- Spectator streaming services
- Analytics and leaderboard services

### Data Sovereignty
Users always own:
- Their pet data (Nostr)
- Their battle history (Nostr)
- Their HoloBall collection (Bitcoin Ordinals)
- Their identity (Nostr keypair)

No data is locked in HoloBall Arena's servers. If the service goes offline, all user data persists on Nostr relays and the Bitcoin blockchain.
