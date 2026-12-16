// Keyboard and mouse state. Coordinates are always logical 1024x640 canvas pixels.
const keys = new Set();
const pressed = new Set();
let clicks = [];
let mouse = { x: 512, y: 320, down: false };
let canvasEl = null;

const BLOCK_DEFAULT = new Set([
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab',
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyP', 'KeyR', 'KeyB', 'KeyC',
  'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Escape',
]);

export function initInput(canvas) {
  canvasEl = canvas;
  window.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (BLOCK_DEFAULT.has(e.code)) e.preventDefault();
    if (!keys.has(e.code)) pressed.add(e.code);
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });
  window.addEventListener('blur', () => {
    keys.clear();
    mouse.down = false;
  });
  canvas.addEventListener('mousemove', (e) => {
    const p = toLogical(e);
    mouse.x = p.x;
    mouse.y = p.y;
  });
  canvas.addEventListener('mousedown', (e) => {
    const p = toLogical(e);
    mouse.x = p.x;
    mouse.y = p.y;
    mouse.down = true;
    clicks.push({ x: p.x, y: p.y, button: e.button });
    e.preventDefault();
  });
  window.addEventListener('mouseup', () => {
    mouse.down = false;
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

function toLogical(e) {
  const rect = canvasEl.getBoundingClientRect();
  const sx = rect.width > 0 ? 1024 / rect.width : 1;
  const sy = rect.height > 0 ? 640 / rect.height : 1;
  return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy };
}

export function isDown(code) {
  return keys.has(code);
}

export function wasPressed(code) {
  return pressed.has(code);
}

export function consumePress(code) {
  if (!pressed.has(code)) return false;
  pressed.delete(code);
  return true;
}

export function axisX() {
  let x = 0;
  if (isDown('KeyA') || isDown('ArrowLeft')) x -= 1;
  if (isDown('KeyD') || isDown('ArrowRight')) x += 1;
  return x;
}

export function axisY() {
  let y = 0;
  if (isDown('KeyW') || isDown('ArrowUp')) y -= 1;
  if (isDown('KeyS') || isDown('ArrowDown')) y += 1;
  return y;
}

export function getMouse() {
  return mouse;
}

export function consumeClick() {
  if (clicks.length === 0) return null;
  return clicks.shift();
}

export function clearClicks() {
  clicks = [];
}

export function endFrame() {
  pressed.clear();
  clicks = [];
}
