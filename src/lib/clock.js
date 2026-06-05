let counter = 0;

export function nextArrival() {
  counter += 1;
  return counter;
}

export function resetArrival() {
  counter = 0;
}
