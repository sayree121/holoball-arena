# 🏟️ HoloBall Arena

**Holodeck-style AI digital pet battle arena for the RP1 spatial fabric metaverse**

> Throw a HoloBall into the spatial fabric → watch a holographic arena materialize around you → battle your AI pet against opponents in real-time 3D → spectators gather from across the metaverse.

HoloBall Arena extends [FabricPet](https://github.com/ep150de/fabricpet) with a spectacular 3D battle arena experience built natively for the [RP1](https://dev.rp1.com/) spatial internet platform, following [Open Metaverse Browser](https://omb.wiki/) standards.

---

## ✨ Features

### 🔮 HoloBall System
- Pokémon-ball-inspired collectible orbs that contain your AI pets
- Throw gesture deploys the ball into 3D space
- Dramatic crack-open animation with holographic energy beam
- Ball visual states: idle (glowing hover), thrown (spinning arc), opening (light burst), deployed, recalled

### 🏟️ Holodeck Arena Generator
- Procedural arena materialization — grid lines expand, walls of light form, environment fills in
- **7 biome themes**: Cyber Grid, Volcanic Forge, Deep Ocean, Crystal Cavern, Void Nexus, Sky Temple, Overgrown Ruins
- Each biome has elemental affinity that affects battle stats
- Reverse materialization when battle ends (arena collapses back into the ball)

### ⚔️ 3D Battle Visualization
- Wraps FabricPet's turn-based battle engine with full 3D rendering
- Move animations with particle effects for all 18+ moves
- Status effect visuals (Sleepy, Dizzy, Dazzled, Charmed, Pumped)
- Dynamic battle camera with cinematic angles
- Hit flash, damage numbers, HP bar animations

### 🌐 RP1 Spatial Fabric Native
- Self-hosted spatial server attaches to RP1's universal spatial fabric
- Network Service Objects (NSOs) for arena, matchmaking, spectator, tournament
- MVMF protocol for real-time state synchronization
- Statabase integration for massive-scale real-time data
- Spatial audio zones (arena interior reverb, exterior ambient)

### 👥 Multiplayer & Social
- Proximity-based matchmaking — challenge nearby players on the spatial fabric
- Nostr-based battle challenges (extends FabricPet's system)
- Spectator mode — anyone nearby can watch arena battles
- Tournament bracket system with Nostr persistence

### 🪙 Bitcoin Ordinals Integration
- HoloBall skins from Ordinal inscriptions
- Ordinal traits affect biome affinity and ball visual effects
- Battle results and rankings stored on Nostr

---

## 🔗 FabricPet Integration

HoloBall Arena is designed as an extension layer on top of FabricPet. It doesn't replace any FabricPet functionality — it adds the 3D spatial arena experience.

| FabricPet Provides | HoloBall Arena Adds |
|---|---|
| Pet state machine & needs system | HoloBall deployment system |
| Turn-based battle engine | 3D arena visualization & VFX |
| MVMF Bridge (stub) | Full MVMF arena services |
| Nostr identity & persistence | Arena challenges & tournaments |
| Bitcoin Ordinals wallet | HoloBall skins & biome affinity |
| VRM avatar loading | Arena-context pet rendering |
| Zustand store | Arena state extensions |

---

## 🏗️ Architecture

```
RP1 Spatial Fabric (Universal Coordinate System)
├── HoloBall Arena (Self-hosted Spatial Server)
│   ├── Arena NSO — Arena lifecycle management
│   ├── Matchmaking NSO — Proximity + Nostr matchmaking
│   ├── Spectator NSO — Spectator session management
│   └── Tournament NSO — Bracket & league management
│
├── FabricPet Core (Linked Dependency)
│   ├── Pet Engine — State machine, needs, evolution
│   ├── Battle Engine — Combat logic, moves, types
│   ├── Nostr Layer — Identity, persistence
│   ├── Wallet — Ordinals integration
│   └── MVMF Bridge — Metaverse connectivity
│
└── Shared Services
    ├── Nostr Relays — Battle history, rankings, challenges
    ├── Bitcoin Ordinals — HoloBall NFTs, pet skins
    └── RP1 Statabase — Real-time arena state
```

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/holoball-arena/holoball-arena.git
cd holoball-arena

# Install dependencies (requires FabricPet as peer dependency)
npm install

# Link FabricPet locally for development
git clone https://github.com/ep150de/fabricpet.git ../fabricpet
cd ../fabricpet && npm link
cd ../holoball-arena && npm link fabricpet

# Start development server
npm run dev
```

---

## 📐 Open Metaverse Standards (OMB Compliance)

Following the [Open Metaverse Browser Wiki](https://omb.wiki/) guidelines:

- **Identity/Auth**: Pet ownership via Nostr keys, portable across services
- **Assets/Scene Formats**: glTF for 3D assets, open pet genome format
- **Networking/Real-time Sync**: MVMF protocol, Statabase for state
- **Spatial Anchors/Routing**: Arena anchored to spatial fabric coordinates
- **Permissions & Safety**: Battle consent, spectator permissions, content safety
- **Service Model**: Self-hosted, discoverable, composable
- **Interoperability**: Pets portable to any OMB-compliant platform

---

## 🎮 The Experience

1. **Enter the spatial fabric** → Walk around the RP1 metaverse
2. **Open HoloBall inventory** → Select your pet
3. **Throw the HoloBall** → Ball arcs through 3D space
4. **Ball cracks open** → Energy beam shoots up, holographic grid expands
5. **Arena materializes** → Walls of light form, biome environment fills in
6. **Pet emerges** → Holographic beam deposits your creature into the arena
7. **Opponent arrives** → Their pet materializes on the other side
8. **Battle!** → Turn-based combat with 3D move animations
9. **Victory/Defeat** → Celebration VFX, XP awarded, stats saved
10. **Arena collapses** → Reverse materialization, folds back into the ball

---

## 📄 License

MIT — Built for the open metaverse.

---

## 🙏 Credits

- [FabricPet](https://github.com/ep150de/fabricpet) — Core pet & battle engine
- [RP1](https://rp1.com/) — Spatial fabric & metaverse browser
- [Open Metaverse Browser Wiki](https://omb.wiki/) — Standards & interoperability
- [Metaverse Standards Forum](https://metaverse-standards.org/) — Open metaverse standards
