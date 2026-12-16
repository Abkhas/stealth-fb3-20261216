// Tide-glass auto pickup and recovering a dropped purse from the floor.
import { dist } from '../world/geometry.js';
import { GLASS_VALUE } from '../items/lootTypes.js';
import { droppedCarryValue } from '../systems/scoring.js';

export function updateLoot(state, dt) {
  const p = state.player;
  for (const g of state.round.glass) {
    g.phase += dt;
    if (g.taken) continue;
    if (dist(p.x, p.y, g.x, g.y) < 14) {
      g.taken = true;
      state.glassCount += 1;
      state.stats.glassTaken += 1;
      state.floaters.push({ x: g.x, y: g.y - 10, text: `+$${GLASS_VALUE} TIDE GLASS`, color: '#8ff5ff', life: 1.6, max: 1.6, vy: -16 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        state.particles.push({ x: g.x, y: g.y, vx: Math.cos(a) * 26, vy: Math.sin(a) * 26 - 8, life: 0.45, max: 0.45, color: '#8ff5ff', size: 2 });
      }
    }
  }
  if (state.droppedPurse) {
    const drop = state.droppedPurse;
    drop.pulse += dt;
    if (dist(p.x, p.y, drop.x, drop.y) < 17) {
      const carry = droppedCarryValue(drop);
      state.purse += drop.value;
      state.glassCount += drop.glass;
      state.relicsCarried = (state.relicsCarried || 0) + (drop.relics || 0);
      state.droppedPurse = null;
      state.message = `RECOVERED DROPPED PURSE ($${carry} carry value)`;
      state.messageTimer = 2.8;
      state.floaters.push({ x: drop.x, y: drop.y - 12, text: `RECOVERED $${carry}`, color: '#62f0b4', life: 2.0, max: 2.0, vy: -18 });
    }
  }
}
