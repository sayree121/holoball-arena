# FabricPet Integration Guide — HoloBall Arena

## Overview

HoloBall Arena is designed as an **extension layer** on top of [FabricPet](https://github.com/ep150de/fabricpet). It imports FabricPet's core modules and wraps them with 3D spatial arena functionality.

## Integration Architecture

```
┌──────────────────────────────────────────┐
│           HoloBall Arena                  │
│                                           │
│  ┌─────────────┐  ┌──────────────────┐  │
│  │ Arena System │  │ HoloBall System  │  │
│  │ (generator,  │  │ (entity, state   │  │
│  │  biomes,     │  │  machine, render)│  │
│  │  holodeck)   │  │                  │  │
│  └──────┬───────┘  └────────┬─────────┘  │
│         │                    │            │
│  ┌──────▼────────────────────▼─────────┐ │
│  │      ArenaBattleManager              │ │
│  │      (orchestrates 3D battle)        │ │
│  └──────────────┬───────────────────────┘ │
│                  │ wraps                   │
├──────────────────┼────────────────────────┤
│                  ▼                         │
│  ┌──────────────────────────────────────┐ │
│  │         FabricPet Core                │ │
│  │                                       │ │
│  │  BattleEngine ◄── battle logic        │ │
│  │  PetStateMachine ◄── pet state        │ │
│  │  NeedsSystem ◄── pet needs            │ │
│  │  MoveDatabase ◄── move definitions    │ │
│  │  BehaviorTree ◄── pet AI              │ │
│  │  MVMFBridge ◄── metaverse connection  │ │
│  │  relayManager ◄── Nostr persistence   │ │
│  │  WalletConnect ◄── Ordinals           │ │
│  │  AvatarLoader ◄── VRM models          │ │
│  │  useStore ◄── Zustand state           │ │
│  └──────────────────────────────────────┘ │
└──────────────────────────────────────────┘
```

## Module-by-Module Integration

### 1. BattleEngine (fabricpet/battle/BattleEngine)

**What FabricPet provides:**
- Turn-based combat resolution
- Damage calculation with type effectiveness
- STAB bonus
- Status effect application/removal
- Speed-priority turn ordering
- Deterministic RNG

**How HoloBall Arena uses it:**
```typescript
import { BattleEngine } from 'fabricpet/battle/BattleEngine';

class ArenaBattleManager {
  private engine: BattleEngine;
  private visualizer: BattleVisualizer;

  async executeTurn(move: Move): Promise<void> {
    // FabricPet handles all battle logic
    const result = this.engine.executeTurn(move);
    
    // HoloBall Arena visualizes the result in 3D
    await this.visualizer.animateResult(result);
  }
}
```

### 2. PetStateMachine (fabricpet/engine/PetStateMachine)

**What FabricPet provides:**
- Pet evolution stages (Egg → Baby → Teen → Adult → Elder)
- State transitions
- XP and leveling

**How HoloBall Arena uses it:**
```typescript
import { PetStateMachine } from 'fabricpet/engine/PetStateMachine';

class HoloBall {
  private petState: PetStateMachine;
  
  // Pet's evolution stage affects arena visuals
  getMaterializationEffect(): MaterializationConfig {
    const stage = this.petState.getCurrentStage();
    return {
      beamIntensity: stage.level * 0.2,
      particleCount: stage.level * 100,
      emergenceDuration: Math.max(1000, 3000 - stage.level * 200)
    };
  }
}
```

### 3. MoveDatabase (fabricpet/engine/MoveDatabase)

**What FabricPet provides:**
- 18+ move definitions
- Move types, power, accuracy
- Move effects and descriptions

**How HoloBall Arena uses it:**
```typescript
import { MoveDatabase } from 'fabricpet/engine/MoveDatabase';

class MoveAnimations {
  // Maps each FabricPet move to a 3D animation
  getAnimation(moveId: string): AnimationConfig {
    const move = MoveDatabase.getMove(moveId);
    return this.animationMap[move.type][move.category];
    // e.g., fire + projectile = fireball animation
  }
}
```

### 4. MVMFBridge (fabricpet/rp1/MVMFBridge)

**What FabricPet provides:**
- Base MVMF model formatting
- Pet state as MVMF model
- Home state as MVMF model

**How HoloBall Arena extends it:**
```typescript
import { MVMFBridge } from 'fabricpet/rp1/MVMFBridge';

class FabricPetMVMFExtension extends MVMFBridge {
  // Adds arena-specific MVMF models
  formatArenaState(arena: ArenaState): MVMFModel { ... }
  formatHoloBallState(ball: HoloBallState): MVMFModel { ... }
  formatSpectatorState(spectators: SpectatorState): MVMFModel { ... }
  
  // Extends pet model with arena context
  formatPetForArena(pet: PetState, arenaPosition: Vector3): MVMFModel { ... }
}
```

### 5. Nostr Layer (fabricpet/nostr/*)

**What FabricPet provides:**
- `relayManager` — Nostr relay connections
- `identity` — NIP-07 key management
- `petStorage` — NIP-78 pet state persistence

**How HoloBall Arena extends it:**
```typescript
import { relayManager } from 'fabricpet/nostr/relayManager';
import { identity } from 'fabricpet/nostr/identity';

class ArenaNostrService {
  // Uses FabricPet's relay manager for arena events
  async publishArenaChallenge(challenge: ArenaChallenge): Promise<void> {
    const event = {
      kind: 30078, // Arena challenge event kind
      content: JSON.stringify({
        ...challenge,
        arenaLocation: challenge.spatialCoordinates,
        spectatorLink: challenge.spectatorUrl
      }),
      tags: [['d', challenge.challengeId]]
    };
    await relayManager.publish(identity.sign(event));
  }

  async publishBattleResult(result: BattleResult): Promise<void> {
    const event = {
      kind: 30079,
      content: JSON.stringify(result),
      tags: [
        ['d', result.battleId],
        ['p', result.winnerId],
        ['p', result.loserId]
      ]
    };
    await relayManager.publish(identity.sign(event));
  }
}
```

### 6. WalletConnect (fabricpet/wallet/WalletConnect)

**What FabricPet provides:**
- UniSat and Xverse wallet connection
- Ordinal inscription fetching
- Trait extraction from ordinal metadata

**How HoloBall Arena uses it:**
```typescript
import { WalletConnect } from 'fabricpet/wallet/WalletConnect';

class HoloBallSkinManager {
  // Uses FabricPet's wallet to fetch ordinals for ball skins
  async loadBallSkins(): Promise<HoloBallSkin[]> {
    const ordinals = await WalletConnect.getInscriptions();
    return ordinals.map(ord => ({
      inscriptionId: ord.id,
      imageUrl: ord.contentUrl,
      traits: ord.metadata.traits,
      biomeAffinity: this.deriveBiomeAffinity(ord.metadata),
      rarityMultiplier: this.calculateRarity(ord.metadata)
    }));
  }
}
```

### 7. AvatarLoader (fabricpet/avatar/AvatarLoader)

**What FabricPet provides:**
- VRM model loading
- Open Source Avatars protocol support
- Three.js rendering setup

**How HoloBall Arena uses it:**
```typescript
import { AvatarLoader } from 'fabricpet/avatar/AvatarLoader';

class ArenaPetRenderer {
  // Uses FabricPet's avatar loader for pet models in arena
  async loadPetModel(petId: string): Promise<THREE.Group> {
    const model = await AvatarLoader.loadVRM(petId);
    
    // Add arena-specific enhancements
    this.addHolographicShader(model);
    this.addElementalAura(model, pet.elementType);
    this.setupBattleAnimations(model);
    
    return model;
  }
}
```

### 8. Zustand Store (fabricpet/store/useStore)

**What FabricPet provides:**
- Global state management
- Pet state slice
- Battle state slice
- Wallet state slice

**How HoloBall Arena extends it:**
```typescript
import { useStore } from 'fabricpet/store/useStore';

// HoloBall Arena adds new slices to the store
const useArenaStore = create((set, get) => ({
  // Import FabricPet store state
  ...useStore.getState(),
  
  // Add arena-specific state
  activeArena: null,
  holoBalls: [],
  spectatorMode: false,
  arenaCamera: 'auto',
  
  // Arena actions
  deployArena: (biome, position) => { ... },
  collapseArena: () => { ... },
  throwHoloBall: (ballId) => { ... },
  recallHoloBall: (ballId) => { ... },
}));
```

## Setup Instructions

### Development Setup
```bash
# 1. Clone both repositories
git clone https://github.com/ep150de/fabricpet.git
git clone https://github.com/holoball-arena/holoball-arena.git

# 2. Install FabricPet
cd fabricpet
npm install
npm link

# 3. Install HoloBall Arena with FabricPet linked
cd ../holoball-arena
npm install
npm link fabricpet

# 4. Start development
npm run dev
```

### Production Setup
```bash
# FabricPet as npm dependency
npm install fabricpet
npm run build
```

## Version Compatibility

| HoloBall Arena | FabricPet | Notes |
|---|---|---|
| 0.1.x | ≥0.1.0 | Initial integration |

HoloBall Arena follows FabricPet's API surface. Breaking changes in FabricPet's exports will require corresponding updates in HoloBall Arena.
