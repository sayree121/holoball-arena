# Architecture — HoloBall Arena

## System Overview

HoloBall Arena is a **spatial battle arena extension** for FabricPet that runs as a self-hosted service on the RP1 spatial fabric. It transforms FabricPet's turn-based battle system into a spectacular holodeck-style 3D experience.

## Layer Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                     │
│  React Components + Three.js 3D Rendering + R3F          │
│  ArenaView | BattleHUD | SpectatorView | HoloBallSelector│
├─────────────────────────────────────────────────────────┤
│                    Visualization Layer                    │
│  ArenaRenderer | BattleVisualizer | HolodeckEffect       │
│  MoveAnimations | StatusEffectVFX | BattleCamera         │
├─────────────────────────────────────────────────────────┤
│                    State Management Layer                 │
│  Zustand Stores (extends FabricPet store)                │
│  arenaStore | holoBallStore | spectatorStore             │
├─────────────────────────────────────────────────────────┤
│                    Game Logic Layer                       │
│  HoloBall System | Arena Generator | Battle Manager      │
│  (wraps FabricPet: BattleEngine, PetStateMachine)       │
├─────────────────────────────────────────────────────────┤
│                    Network Service Layer                  │
│  NSOs: Arena | Matchmaking | Spectator | Tournament      │
│  MVMF Protocol | Statabase Adapter                       │
├─────────────────────────────────────────────────────────┤
│                    Spatial Integration Layer              │
│  SpatialRegistration | ProximityDetection | ArenaAnchor  │
│  FabricPetMVMFExtension                                  │
├─────────────────────────────────────────────────────────┤
│                    External Services                      │
│  RP1 Spatial Fabric | Nostr Relays | Bitcoin Ordinals    │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

### Battle Initiation Flow
```
Player throws HoloBall
  → HoloBallStateMachine: idle → thrown → opening
  → ArenaStateMachine: dormant → materializing
  → ArenaGenerator creates procedural arena geometry
  → HolodeckEffect renders materialization sequence
  → ArenaNSO broadcasts arena state via MVMF
  → MatchmakingNSO finds opponent (proximity or Nostr)
  → Opponent's HoloBall deploys
  → ArenaStateMachine: materializing → active
  → ArenaBattleManager wraps FabricPet BattleEngine
  → Battle begins
```

### Battle Turn Flow
```
Player selects move (BattleHUD)
  → ArenaBattleManager sends to FabricPet BattleEngine
  → BattleEngine resolves turn (damage, effects, etc.)
  → BattleVisualizer maps result to 3D animations
  → MoveAnimations plays attack VFX
  → StatusEffectVFX updates active effects
  → BattleCamera adjusts for dramatic angle
  → ArenaNSO syncs state to spectators via MVMF
  → Nostr event records turn for persistence
```

### Arena Collapse Flow
```
Battle resolves (winner determined)
  → Victory/defeat animations play
  → XP awarded, stats saved to Nostr (FabricPet)
  → ArenaStateMachine: active → resolving → collapsing
  → HolodeckEffect plays reverse materialization
  → Pets recalled to HoloBalls
  → Arena geometry removed
  → ArenaStateMachine: collapsing → dormant
  → ArenaNSO deregisters from spatial fabric
```

## Key Design Decisions

### 1. Extension, Not Fork
HoloBall Arena imports and wraps FabricPet modules rather than forking them. This ensures:
- FabricPet can be updated independently
- Battle logic stays in one place (FabricPet's BattleEngine)
- Pet state management remains FabricPet's responsibility
- HoloBall Arena focuses purely on the spatial/visual layer

### 2. NSO-Based Architecture
Each major feature is a separate Network Service Object:
- **ArenaNSO**: Arena lifecycle (create, materialize, battle, collapse)
- **MatchmakingNSO**: Finding opponents (proximity + Nostr)
- **SpectatorNSO**: Managing spectator sessions and cameras
- **TournamentNSO**: Bracket management and progression

This follows RP1's service-oriented architecture and allows each service to scale independently.

### 3. Procedural Arena Generation
Arenas are generated procedurally from biome definitions rather than pre-built. This allows:
- Infinite variety within each biome theme
- Dynamic sizing based on battle type (1v1, tournament, etc.)
- Biome selection based on pet types or random selection
- Future community-created biome definitions

### 4. Spatial-First Design
Everything is designed around RP1's spatial fabric:
- Arenas occupy real coordinates in the spatial fabric
- Proximity detection enables organic matchmaking
- Spectators physically walk up to arenas
- Spatial audio creates immersive soundscapes
- Arena materialization is visible to all nearby users

## Technology Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 + TypeScript |
| 3D Rendering | Three.js + React Three Fiber + Drei |
| State Management | Zustand (extends FabricPet store) |
| Avatar/Pet Rendering | @pixiv/three-vrm |
| Identity | Nostr (NIP-07, NIP-78) |
| Wallet | sats-connect (Bitcoin Ordinals) |
| Metaverse | RP1 MVMF + Statabase |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
