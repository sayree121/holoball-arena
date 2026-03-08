# Game Design — HoloBall Arena

## Core Fantasy

*"You reach into your inventory and pull out a glowing orb. With a flick of your wrist, you hurl it into the open space before you. The ball cracks open mid-air — a beam of light shoots skyward. Holographic grid lines race outward from the impact point, forming walls of shimmering energy. The ground transforms into a volcanic landscape with rivers of lava. Your creature materializes in a column of light, roaring to life. Across the arena, your opponent's pet emerges. The crowd of spectators that has gathered cheers. Battle begins."*

## The HoloBall

### Concept
A HoloBall is a collectible container for an AI pet. Inspired by Pokéballs but reimagined as holographic technology — translucent energy spheres with swirling patterns inside that hint at the creature within.

### Visual States
| State | Appearance |
|---|---|
| **Idle** | Gently hovering, slow rotation, inner glow pulses with pet's element color |
| **Selected** | Brighter glow, faster rotation, particle trail |
| **Thrown** | Spinning rapidly, energy trail, arc trajectory |
| **Opening** | Cracks appear as light, splits into halves, energy burst |
| **Deployed** | Halves orbit above arena, tethered by energy beams |
| **Recalled** | Reverse opening, pet dissolves into beam, ball reforms |
| **Empty** | Dim, no inner glow, translucent shell |

### HoloBall Customization (Ordinals)
- Bitcoin Ordinal inscriptions can be applied as HoloBall skins
- Ordinal traits affect the ball's visual effects (particle color, glow intensity)
- Rare ordinals grant biome affinity bonuses
- The ball's appearance reflects the pet's element type

## Arena System

### Materialization Sequence (The "Holodeck Effect")
This is the signature visual moment — the arena appearing from nothing:

1. **Impact** (0.0s) — HoloBall hits ground, energy pulse ripples outward
2. **Grid Formation** (0.0-1.0s) — Holographic grid lines race outward from center, forming a circular floor pattern
3. **Wall Rise** (0.5-2.0s) — Vertical energy barriers rise from the grid edges, forming arena walls
4. **Biome Fill** (1.0-2.5s) — The grid cells fill with biome-specific terrain (lava, water, crystals, etc.)
5. **Atmosphere** (1.5-3.0s) — Sky/ceiling forms, ambient particles appear, lighting shifts to biome theme
6. **Stabilize** (2.5-3.0s) — Final shimmer, arena solidifies, ready for battle

### Biome Themes

Each biome has unique visuals, sounds, and gameplay effects:

#### ⚡ Cyber Grid
- Tron-like neon lines, data streams, digital rain
- Electric-type pets get +20% stats
- Water-type pets get -20% stats

#### 🔥 Volcanic Forge
- Lava rivers, obsidian pillars, ember particles, heat shimmer
- Fire-type pets get +20% stats
- Grass-type pets get -20% stats

#### 🌊 Deep Ocean
- Bioluminescent coral, bubble streams, water caustics
- Water-type pets get +20% stats
- Fire-type pets get -20% stats

#### 💎 Crystal Cavern
- Prismatic crystals, refracted light beams, gem sparkles
- Earth-type pets get +20% stats
- Electric-type pets get -20% stats

#### 🌑 Void Nexus
- Star fields, dark matter wisps, gravity distortion
- Dark-type pets get +20% stats
- Light-type pets get -20% stats

#### ☀️ Sky Temple
- Floating clouds, golden light beams, wind effects
- Light-type pets get +20% stats
- Dark-type pets get -20% stats

#### 🌿 Overgrown Ruins
- Bioluminescent vines, spore particles, ancient stone
- Grass-type pets get +20% stats
- Earth-type pets get -20% stats

### Biome Selection
- **Random**: Default — system picks a random biome
- **Challenger's Choice**: The player who initiates gets to pick
- **Elemental Match**: Biome matches the challenger's pet element
- **Neutral**: Both players agree on a biome, or system picks one neutral to both

## Battle System

### Integration with FabricPet
HoloBall Arena uses FabricPet's battle engine directly:
- 7 elemental types (Fire, Water, Grass, Electric, Earth, Light, Dark)
- Type effectiveness chart
- STAB (Same Type Attack Bonus)
- 18+ moves with varying power, accuracy, and effects
- 5 status effects (Sleepy, Dizzy, Dazzled, Charmed, Pumped)
- Speed-priority turn order
- Deterministic RNG for verifiable battles

### 3D Battle Visualization
Each battle event from FabricPet's engine maps to a 3D animation:

| Battle Event | 3D Visualization |
|---|---|
| Move selected | Pet winds up animation |
| Attack hits | Elemental VFX projectile/effect + hit flash |
| Damage dealt | HP bar animation + damage number popup |
| Status applied | Status icon + visual effect on pet |
| Status cleared | Effect dissipates |
| Pet faints | Dramatic fall + dissolve into particles |
| Victory | Winner celebration + crowd cheer + XP animation |

### Move Animation Categories
- **Projectile**: Energy ball/beam travels from attacker to target
- **Area**: Effect covers the arena floor/area around target
- **Contact**: Attacker rushes to target, impact effect
- **Buff/Debuff**: Aura effect on self or target
- **Status**: Unique visual per status type

### Camera System
Dynamic camera that enhances the battle drama:
- **Idle**: Slow orbit around arena center
- **Move Selection**: Zoom to active pet
- **Attack**: Follow projectile or track rush
- **Impact**: Shake + zoom on hit
- **Critical Hit**: Slow-motion zoom
- **Victory**: Cinematic sweep around winner

## Matchmaking

### Proximity Matching
- RP1 spatial fabric detects nearby players
- Players within arena detection radius see a "Challenge" prompt
- Both players must accept to start a battle
- Arena materializes at the midpoint between players

### Nostr Challenge
- Extends FabricPet's existing Nostr battle challenge system
- Challenge includes arena location coordinates
- Challenged player can navigate to the arena location
- Spectator link included for sharing

### Tournament Mode
- Bracket-based tournaments (8, 16, 32 players)
- Tournament brackets stored on Nostr
- Multiple arenas can run simultaneously
- Winners advance, losers spectate
- Final battle gets a special "Grand Arena" biome

## Spectator System

### How It Works
- Any user on the RP1 spatial fabric near an active arena can see it
- Walking closer triggers spectator mode
- Spectators see the full arena, both pets, and all battle effects
- Spectator camera can be freely controlled or follow the action
- Spectator count displayed on arena exterior

### Spectator Features
- Free camera mode (orbit, zoom, pan)
- Auto-camera (follows the action)
- Pet info overlay (stats, moves, HP)
- Battle log sidebar
- Cheer/react emotes (visible to battlers)

## Progression

### Pet Progression (via FabricPet)
- XP earned from battles
- Level ups increase stats
- Evolution at milestone levels (5 stages)
- New moves learned at level thresholds

### Arena Progression (HoloBall Arena)
- **Arena Rank**: Based on wins/losses, determines matchmaking tier
- **Biome Mastery**: Win in each biome to unlock mastery badges
- **Tournament Trophies**: Stored on Nostr, displayed on player profile
- **HoloBall Collection**: Collect different ball styles via Ordinals
