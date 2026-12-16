// Screenshot staging table shared by main.js and the capture tooling.
export const SHOTS = [
  { id: 'cover', file: '1-cover.jpg', title: 'Cover: Sluice Kitchen near miss, bank vs carry decision' },
  { id: 'alarm', file: '2-alarm.jpg', title: 'Seen and alarm recovery in Lantern Gallery' },
  { id: 'masking', file: '3-masking.jpg', title: 'Pump masking and rolling cover in Bell Loft' },
  { id: 'title', file: '4-title.jpg', title: 'Title campaign, rounds, par times and controls' },
];

export function shotFromQuery(search) {
  try {
    const params = new URLSearchParams(search || '');
    const id = params.get('shot');
    return SHOTS.some((s) => s.id === id) ? id : null;
  } catch {
    return null;
  }
}
