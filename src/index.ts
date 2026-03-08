/**
 * HoloBall Arena — Main Entry Point
 * 
 * Holodeck-style AI digital pet battle arena for the RP1 spatial fabric metaverse.
 * Extends FabricPet with spectacular 3D arena battles.
 * 
 * @see https://github.com/ep150de/fabricpet
 * @see https://dev.rp1.com/
 * @see https://omb.wiki/
 */

// ============================================================
// Types
// ============================================================
export type {
  Vector3,
  SpatialCoordinate,
  ElementType,
  HoloBallState,
  HoloBallData,
  HoloBallSkin,
  HoloBallThrowParams,
  ArenaStatus,
  BiomeId,
  BiomeSelectionMode,
  BiomeDefinition,
  ArenaData,
  MaterializationPhase,
  ArenaBattleData,
  ArenaPlayerData,
  BattleTurnResult,
  CameraMode,
  CameraState,
  SpectatorData,
  SpectatorSessionData,
  MatchmakingMode,
  MatchmakingRequest,
  MatchmakingResult,
  TournamentSize,
  TournamentStatus,
  TournamentData,
  TournamentBracket,
  TournamentRound,
  TournamentMatch,
  MVMFModel,
  NSOEndpoint,
  ArenaChallenge,
  ArenaBattleResult,
  AudioEvent,
  AudioConfig,
  ParticleConfig,
  ShaderConfig,
} from './types';

// ============================================================
// HoloBall System
// ============================================================
export { HoloBall } from './holoball/HoloBall';
export { HoloBallStateMachine } from './holoball/HoloBallStateMachine';
export type { HoloBallStateMachineConfig, HoloBallEvent, HoloBallPhaseInfo } from './holoball/HoloBallStateMachine';
export { HoloBallInventory } from './holoball/HoloBallInventory';
export { HoloBallRenderer } from './holoball/HoloBallRenderer';

// ============================================================
// Arena System
// ============================================================
export { ArenaGenerator } from './arena/ArenaGenerator';
export type { ArenaGeometry } from './arena/ArenaGenerator';
export { ArenaStateMachine } from './arena/ArenaStateMachine';
export type { ArenaEvent, ArenaStateMachineConfig } from './arena/ArenaStateMachine';
export { HolodeckEffect } from './arena/HolodeckEffect';
export type { HolodeckEffectConfig } from './arena/HolodeckEffect';
export { ArenaAudio } from './arena/ArenaAudio';

// ============================================================
// Battle System
// ============================================================
export { ArenaBattleManager } from './battle/ArenaBattleManager';
export type { FabricPetBattleEngine, BattleEvent, BattleEventType } from './battle/ArenaBattleManager';
export { BattleVisualizer } from './battle/BattleVisualizer';
export type { VisualizationConfig } from './battle/BattleVisualizer';
export { BattleCamera } from './battle/BattleCamera';
export type { BattleCameraConfig } from './battle/BattleCamera';

// ============================================================
// NSO Services (RP1 Network Service Objects)
// ============================================================
export { ArenaNSO } from './nso/ArenaNSO';
export { MatchmakingNSO } from './nso/MatchmakingNSO';
export { SpectatorNSO } from './nso/SpectatorNSO';
export { TournamentNSO } from './nso/TournamentNSO';

// ============================================================
// Spatial Integration (RP1 Spatial Fabric)
// ============================================================
export { SpatialRegistration } from './spatial/SpatialRegistration';
export { FabricPetMVMFExtension } from './spatial/FabricPetMVMFExtension';
export type { FabricPetMVMFBridge } from './spatial/FabricPetMVMFExtension';
export { ProximityDetection } from './spatial/ProximityDetection';
export type { NearbyEntity, ProximityConfig } from './spatial/ProximityDetection';

// ============================================================
// State Management (Zustand Stores)
// ============================================================
export { useArenaStore } from './store/arenaStore';
export type { ArenaStoreState } from './store/arenaStore';
export { useHoloBallStore } from './store/holoBallStore';
export type { HoloBallStoreState } from './store/holoBallStore';
export { useSpectatorStore } from './store/spectatorStore';
export type { SpectatorStoreState } from './store/spectatorStore';

// ============================================================
// React Components
// ============================================================
export { ArenaView } from './components/ArenaView';
export { BattleHUD } from './components/BattleHUD';
export { HoloBallSelector } from './components/HoloBallSelector';

// ============================================================
// Utilities
// ============================================================
export {
  ELEMENT_COLORS,
  STATUS_COLORS,
  ARENA_DEFAULTS,
  HOLOBALL_DEFAULTS,
  BATTLE_DEFAULTS,
  CAMERA_DEFAULTS,
  NOSTR_EVENT_KINDS,
  BIOME_IDS,
} from './utils/arenaConstants';

export {
  createParticleBurst,
  createHolographicGrid,
  createEnergyBeam,
  createPulsingRing,
  lerpColor,
  disposeObject,
} from './utils/vfxHelpers';
