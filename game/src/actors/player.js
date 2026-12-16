// Player movement: WASD/arrows, Shift to sneak, wall sliding, and footstep dust.
import { PLAYER } from '../config.js';
import { moveCircle } from '../world/collision.js';
import { surfaceAt } from '../world/grid.js';
import { axisX, axisY, isDown } from '../input.js';
import { loadInfo } from './weight.js';

const DUST = { stone: '#f4d59a', carpet: '#e7a36b', grate: '#c9b08a' };

export function updatePlayer(state, dt) {
  const p = state.player;
  const grid = state.round.grid;
  p.sneaking = isDown('ShiftLeft') || isDown('ShiftRight');
  let ax = axisX();
  let ay = axisY();
  const len = Math.hypot(ax, ay);
  if (len > 0) {
    ax /= len;
    ay /= len;
    p.angle = Math.atan2(ay, ax);
  }
  p.moving = len > 0;
  const speed = (p.sneaking ? PLAYER.sneak : PLAYER.walk) * loadInfo(state).speedFactor;
  if (p.moving) {
    const moved = moveCircle(grid, p, ax * speed * dt, ay * speed * dt, p.radius);
    p.x = moved.x;
    p.y = moved.y;
    p.stepPhase += dt * (p.sneaking ? 5 : 9);
    p.stepTimer = (p.stepTimer || 0) - dt;
    if (p.stepTimer <= 0) {
      p.stepTimer = p.sneaking ? 0.34 : 0.2;
      const surface = surfaceAt(grid, p.x, p.y);
      const col = DUST[surface] || DUST.stone;
      for (let i = 0; i < (p.sneaking ? 1 : 2); i++) {
        state.particles.push({
          x: p.x + (Math.random() - 0.5) * 6,
          y: p.y + 4,
          vx: -ax * 8 + (Math.random() - 0.5) * 14,
          vy: -ay * 8 + (Math.random() - 0.5) * 10,
          life: 0.34,
          max: 0.34,
          color: col,
          size: p.sneaking ? 1.2 : 2,
        });
      }
      if (state.soundQueue) state.soundQueue.push(p.sneaking ? 'stepSoft' : 'step');
    }
  }
}
