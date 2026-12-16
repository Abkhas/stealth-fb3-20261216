// The three priced tools: lure -$25, smoke -$150, pick -$75. Costs are deducted from the round payout.
export const TOOLS = [
  { key: '1', id: 'lure', name: 'LURE', cost: 25, stock: 2, hint: 'CLICK TO TOSS A CHIME LURE' },
  { key: '2', id: 'smoke', name: 'SMOKE', cost: 150, stock: 1, hint: 'CLICK TO TOSS A SIGHT-BLOCKING CLOUD' },
  { key: '3', id: 'pick', name: 'PICK', cost: 75, stock: 1, hint: 'HOLD E AT A LOCKED EXIT TO PICK IT' },
];

export const TOOL_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

export function toolFor(id) {
  return TOOL_BY_ID[id] || TOOLS[0];
}

export function toolCost(id) {
  return toolFor(id).cost;
}
