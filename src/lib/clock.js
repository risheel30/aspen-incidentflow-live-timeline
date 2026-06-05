let offset = 0;

export function now() {
  return Date.now() + offset;
}

export function advanceClock(ms) {
  offset += ms;
}

export function resetClock() {
  offset = 0;
}
