// Keeper movement: patrol, investigate, hunt the last seen spot, or chase when SEEN.
import { KEEPER } from '../config.js';
import { angleTo, dist, turnToward } from '../world/geometry.js';
import { moveCircle } from '../world/collision.js';
import { patrolStep } from '../world/patrol.js';
import { senseKeeper } from './keeperVision.js';
import { updateKeeperState } from './keeperStates.js';
import { updateSpeech, say, SPEECH } from './keeperSpeech.js';
import { catchPlayer } from './catch.js';
import { patrolSpeedMul, searchSpeedMul } from '../systems/alarmEffect.js';

function moveToward(k, tx, ty, speed, grid, dt) {
  const a = angleTo(k.x, k.y, tx, ty);
  if (k.avoidTimer > 0) {
    k.avoidTimer -= dt;
    k.angle = turnToward(k.angle, a + k.avoid * 0.95, 9 * dt);
  } else {
    k.angle = turnToward(k.angle, a, 9 * dt);
  }
  const step = speed * dt;
  const moved = moveCircle(grid, k, Math.cos(k.angle) * step, Math.sin(k.angle) * step, 7);
  k.x = moved.x;
  k.y = moved.y;
  if (moved.hitX || moved.hitY) {
    if (k.avoidTimer <= 0) {
      k.avoid = (k.id.charCodeAt(k.id.length - 1) % 2 === 0) ? 1 : -1;
      k.avoidTimer = 0.55;
    }
  }
  return dist(k.x, k.y, tx, ty);
}

export function updateKeeper(state, k, dt, blockers) {
  const info = senseKeeper(state, k, dt, blockers);
  updateKeeperState(state, k, dt, info);
  const grid = state.round.grid;
  let moving = false;

  if (k.state === 'SEEN') {
    const p = state.player;
    k.lastSeen = { x: p.x, y: p.y, timer: 2.4 };
    const d = moveToward(k, p.x, p.y, KEEPER.seenSpeed, grid, dt);
    moving = true;
    if (d < KEEPER.catchDist) {
      catchPlayer(state, k);
    }
  } else if (k.state === 'HUNTING') {
    const target = k.lastSeen || k.investigate;
    if (target) {
      const d = moveToward(k, target.x, target.y, KEEPER.huntSpeed, grid, dt);
      moving = true;
      if (d < 10) {
        k.scan += dt;
        k.angle += Math.sin(k.scan * 3) * dt * 1.8;
      }
    }
  } else if (k.state === 'SEARCHING') {
    if (k.investigate) {
      const d = moveToward(k, k.investigate.x, k.investigate.y, KEEPER.searchSpeed * searchSpeedMul(state), grid, dt);
      moving = true;
      if (d < 9) {
        k.investigateTimer -= dt;
        k.scan += dt;
        k.angle += Math.sin(k.scan * 2.8) * dt * 1.6;
        if (k.investigateTimer <= 0) {
          k.investigate = null;
          k.investigateTimer = 1.2;
        }
      }
    } else {
      k.scan += dt;
      k.angle += Math.sin(k.scan * 2.4) * dt * 1.5;
      k.investigateTimer -= dt;
      if (k.investigateTimer <= 0 && k.suspicion < KEEPER.searchAt) {
        k.state = 'ROUNDS';
        k.pause = 0.4;
        say(k, SPEECH.calm, 'calm', 1.6);
      }
    }
  } else {
    const res = patrolStep(k, grid, dt, k.speed * patrolSpeedMul(state));
    moving = res.moving;
  }

  k.stepPhase += dt * (moving ? (k.state === 'SEEN' ? 11 : 6) : 1.5);
  k.moving = moving;
  updateSpeech(k, dt);
}
