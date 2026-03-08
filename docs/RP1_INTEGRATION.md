# RP1 Integration Guide — HoloBall Arena

## Overview

HoloBall Arena is built natively for the RP1 spatial internet platform. This document details how the arena integrates with RP1's core technologies.

## Spatial Fabric Integration

### What is the Spatial Fabric?
RP1's spatial fabric is an unsharded, unlimited coordinate system that connects all users and services in real-time. Think of it as the "ground" of the metaverse — a persistent 3D space where everything exists.

### How HoloBall Arena Uses It
- **Arena Placement**: Each arena occupies a real position in the spatial fabric with a defined radius
- **Discovery**: Users walking through the spatial fabric can discover active arenas
- **Proximity**: The fabric's coordinate system enables proximity-based matchmaking
- **Persistence**: Arena locations can be bookmarked and revisited
- **Scale**: RP1's unsharded architecture means thousands of arenas can exist simultaneously

### Spatial Registration
```typescript
// When an arena materializes, it registers with the spatial fabric
const registration = {
  serviceId: 'holoball-arena',
  position: { x: 100, y: 0, z: 200 },  // Spatial fabric coordinates
  radius: 15,                             // Arena footprint
  metadata: {
    biome: 'cyber_grid',
    status: 'active',
    players: ['nostr_pubkey_1', 'nostr_pubkey_2'],
    spectatorCount: 12
  }
};
```

## MVMF (Metaversal Model Foundation)

### What is MVMF?
MVMF is RP1's open standard for real-time networked service communication. It replaces traditional REST APIs with stateless, real-time models that services use to communicate.

### HoloBall Arena MVMF Models

#### ArenaState Model
Real-time state of an active arena:
```typescript
interface ArenaStateModel {
  arenaId: string;
  status: 'materializing' | 'active' | 'resolving' | 'collapsing';
  biome: string;
  position: Vector3;
  radius: number;
  players: {
    challenger: PlayerState;
    defender: PlayerState;
  };
  currentTurn: number;
  spectatorCount: number;
  timestamp: number;
}
```

#### HoloBallState Model
Real-time state of a HoloBall deployment:
```typescript
interface HoloBallStateModel {
  ballId: string;
  ownerId: string;
  state: 'idle' | 'thrown' | 'opening' | 'deployed' | 'recalled';
  position: Vector3;
  velocity: Vector3;
  petId: string;
  animationProgress: number;
}
```

#### SpectatorState Model
```typescript
interface SpectatorStateModel {
  arenaId: string;
  spectators: Array<{
    userId: string;
    position: Vector3;
    cameraMode: 'free' | 'auto';
  }>;
}
```

### MVMF Bridge Extension
HoloBall Arena extends FabricPet's existing MVMF Bridge:
```typescript
// FabricPet provides the base bridge
import { MVMFBridge } from 'fabricpet/rp1/MVMFBridge';

// HoloBall Arena extends it with arena-specific models
class FabricPetMVMFExtension extends MVMFBridge {
  // Adds arena state broadcasting
  broadcastArenaState(state: ArenaStateModel): void;
  
  // Adds HoloBall state sync
  syncHoloBallState(state: HoloBallStateModel): void;
  
  // Adds spectator management
  updateSpectators(state: SpectatorStateModel): void;
}
```

## Network Service Objects (NSOs)

### What are NSOs?
NSOs are RP1's unified API for real-time and stateless services. Each NSO handles a specific domain of functionality and communicates via MVMF.

### HoloBall Arena NSOs

#### ArenaNSO
Manages the complete arena lifecycle:
- Create arena at spatial coordinates
- Trigger materialization sequence
- Manage battle state transitions
- Handle arena collapse
- Register/deregister from spatial fabric

#### MatchmakingNSO
Handles finding opponents:
- Proximity scan via spatial fabric
- Nostr challenge relay
- Skill-based matching (arena rank)
- Queue management for tournaments

#### SpectatorNSO
Manages spectator experience:
- Track spectator positions
- Broadcast battle events to spectators
- Manage spectator camera feeds
- Handle spectator emotes/reactions

#### TournamentNSO
Manages competitive play:
- Create tournament brackets
- Track match progression
- Handle bracket advancement
- Persist results to Nostr

## Statabase Integration

### What is Statabase?
RP1's high-performance real-time data engine. It handles real-time sync while traditional databases handle historical data.

### HoloBall Arena Collections
- **active_arenas**: Currently materialized arenas and their states
- **battle_states**: Real-time battle data (turns, HP, effects)
- **spectator_sessions**: Active spectator connections
- **matchmaking_queue**: Players looking for matches

### Usage Pattern
```typescript
// Real-time data goes through Statabase
statabase.set('active_arenas', arenaId, arenaState);
statabase.subscribe('active_arenas', arenaId, onArenaUpdate);

// Historical data goes through Nostr
nostr.publish(battleResultEvent);
nostr.query(leaderboardFilter);
```

## Spatial Audio

### Audio Zones
HoloBall Arena defines two spatial audio zones:

1. **Arena Interior** (inside the arena walls)
   - Enclosed reverb (0.4)
   - Higher rolloff (1.5) — sounds stay inside
   - Battle SFX, move sounds, pet cries
   - Announcer voice

2. **Arena Exterior** (outside, for spectators and passersby)
   - Open reverb (0.1)
   - Normal rolloff (1.0)
   - Muffled battle sounds
   - Crowd ambience
   - Arena hum

### Audio Events
- Ball throw whoosh
- Arena materialization (building energy → grid snap → environment fill)
- Pet emergence beam
- Move-specific attack sounds
- Hit impacts
- Status effect sounds
- Victory fanfare
- Arena collapse (reverse materialization)

## Cross-Device Support

Following RP1's cross-device philosophy:
- **VR**: Full immersive arena experience, gesture-based ball throwing
- **AR**: Arena overlays onto real-world space
- **Desktop**: Mouse/keyboard controls, click to throw
- **Mobile**: Touch controls, swipe to throw

## Self-Hosting

HoloBall Arena is designed to be self-hosted:
```bash
# Deploy your own arena server
npm run build
npm run deploy -- --server your-server.com

# Register with RP1 spatial fabric
npm run register -- --fabric-url rp1.com/fabric
```

Your server maintains full ownership of:
- Arena configurations
- Battle history
- Matchmaking logic
- Custom biome definitions
- Monetization (if any)
