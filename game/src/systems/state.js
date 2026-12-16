// The single mutable game state: campaign meta, current round, player, purse and effects.
import { PLAYER } from '../config.js';
import { buildRound } from '../world/mapParser.js';
import { LEVELS } from '../levels/levelIndex.js';
import { defaultCampaign } from './campaign.js';

export function createState(campaign) {
  return {
    mode: 'title',
    roundIndex: 0,
    round: null,
    campaign: campaign || defaultCampaign(),
    time: 0,
    elapsed: 0,
    alarm: 0,
    player: {
      x: 0,
      y: 0,
      angle: -Math.PI / 2,
      moving: false,
      sneaking: false,
      radius: PLAYER.radius,
      hold: 0,
      holdTarget: null,
      holdLabel: '',
      stepPhase: 0,
    },
    purse: 0,
    glassCount: 0,
    relicsCarried: 0,
    carriedSuspicion: 0,
    expenses: 0,
    tool: 'lure',
    stock: { lure: 2, smoke: 1, pick: 1 },
    smoke: [],
    lures: [],
    particles: [],
    floaters: [],
    soundQueue: [],
    pumpPulse: 0,
    pumpMaskRemaining: 0,
    bellRemaining: 0,
    lighterRemaining: null,
    droppedPurse: null,
    exitSeal: 0,
    caughtCount: 0,
    seenCount: 0,
    nearMiss: null,
    nearMissCount: 0,
    noise: { label: 'SOFT', soft: true, radius: 0, masked: false, surface: 'stone' },
    message: '',
    messageTimer: 0,
    result: null,
    exitChoice: false,
    pausedFrom: null,
    flags: {},
    stats: { lootTaken: 0, glassTaken: 0, toolsUsed: 0, alarms: 0 },
  };
}

export function loadRoundIntoState(state, roundIndex) {
  state.roundIndex = roundIndex;
  state.round = buildRound(LEVELS[roundIndex]);
  state.time = 0;
  state.elapsed = 0;
  state.alarm = 0;
  state.player.x = state.round.start.x;
  state.player.y = state.round.start.y;
  state.player.angle = -Math.PI / 2;
  state.player.moving = false;
  state.player.sneaking = false;
  state.player.hold = 0;
  state.player.holdTarget = null;
  state.player.holdLabel = '';
  state.purse = 0;
  state.glassCount = 0;
  state.relicsCarried = 0;
  state.carriedSuspicion = 0;
  state.expenses = 0;
  state.tool = 'lure';
  state.stock = { lure: 2, smoke: 1, pick: 1 };
  state.smoke = [];
  state.lures = [];
  state.particles = [];
  state.floaters = [];
  state.soundQueue = [];
  state.pumpPulse = 0;
  state.pumpMaskRemaining = 0;
  state.bellRemaining = 0;
  state.lighterRemaining = null;
  state.droppedPurse = null;
  state.exitSeal = 0;
  state.caughtCount = 0;
  state.seenCount = 0;
  state.nearMiss = null;
  state.nearMissCount = 0;
  state.message = '';
  state.messageTimer = 0;
  state.result = null;
  state.exitChoice = false;
  state.pausedFrom = null;
  state.flags = {};
  state.stats = { lootTaken: 0, glassTaken: 0, toolsUsed: 0, alarms: 0 };
  state.noise = { label: 'SOFT', soft: true, radius: 0, masked: false, surface: 'stone' };
  return state;
}

export function startRoundState(state, roundIndex) {
  loadRoundIntoState(state, roundIndex);
  state.mode = 'play';
  return state;
}
