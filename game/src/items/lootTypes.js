// The 21 priced relics (three per round, $165 base each) and the tide-glass bonus.
export const GLASS_VALUE = 15;
export const BASE_LOOT = 165;

export const LOOT_TYPES = {
  ladle: { label: 'COPPER LADLE', value: 45, color: '#ffb45e', shape: 'tool' },
  eel: { label: 'SALTED EEL', value: 55, color: '#9fe8ff', shape: 'fish' },
  skimmer: { label: 'SILVER SKIMMER', value: 65, color: '#e6f4ff', shape: 'tool' },
  seal: { label: 'LEDGER SEAL', value: 50, color: '#ff7b6b', shape: 'seal' },
  abacus: { label: 'BRASS ABACUS', value: 60, color: '#ffd35e', shape: 'book' },
  stamp: { label: 'WAX STAMP', value: 55, color: '#ff8f7a', shape: 'seal' },
  lens: { label: 'GALLERY LENS', value: 50, color: '#8ff5ff', shape: 'gem' },
  wick: { label: 'WICK CROWN', value: 65, color: '#ffe27a', shape: 'crown' },
  frame: { label: 'GILT FRAME', value: 50, color: '#ffcf6a', shape: 'book' },
  tally: { label: 'PUMP TALLY', value: 55, color: '#ffb45e', shape: 'book' },
  chalice: { label: 'CHAPEL CHALICE', value: 60, color: '#ffe27a', shape: 'crown' },
  piston: { label: 'BRASS PISTON', value: 50, color: '#ffc16b', shape: 'tool' },
  rope: { label: 'BELL ROPE', value: 55, color: '#f2c48b', shape: 'tool' },
  prism: { label: 'LOFT PRISM', value: 60, color: '#b9a5ff', shape: 'gem' },
  clapper: { label: 'BRONZE CLAPPER', value: 50, color: '#ffb45e', shape: 'tool' },
  key: { label: 'MASTER KEY', value: 55, color: '#ffe27a', shape: 'tool' },
  ledger: { label: 'VAULT LEDGER', value: 60, color: '#ff8d6b', shape: 'book' },
  lockseal: { label: 'LOCK SEAL', value: 50, color: '#ff7b6b', shape: 'seal' },
  pearl: { label: 'CROWN PEARL', value: 60, color: '#fff0d0', shape: 'gem' },
  diamond: { label: 'TIDE DIAMOND', value: 65, color: '#8ff5ff', shape: 'gem' },
  regent: { label: 'REGENT SEAL', value: 40, color: '#ff7b6b', shape: 'seal' },
};

export function makeLoot(type, x, y, index) {
  const def = LOOT_TYPES[type] || { label: type, value: 50, color: '#ffd35e', shape: 'gem' };
  return { id: `loot-${index}`, type, label: def.label, value: def.value, color: def.color, shape: def.shape, x, y, taken: false, phase: index * 1.7 };
}
