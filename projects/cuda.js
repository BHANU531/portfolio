'use strict';

const controls = document.querySelector('.schedule-controls');
const limits = controls.querySelectorAll('button');
const tracks = document.querySelectorAll('.track');
const result = document.querySelector('.schedule-result');
const explanations = {
  1: 'A, B, and C run in sequence. Each waits for the previous network to finish.',
  2: 'A and B start together. C starts when B finishes at time 2.',
  3: 'All three start together. Network C finishes last.'
};

function schedule(limit) {
  // Each ready network takes the first free slot. Each block lasts one unit.
  const available = Array(limit).fill(0);
  for (const track of tracks) {
    const start = Math.min(...available);
    track.firstElementChild.style.gridColumnStart = String(start + 1);
    available[available.indexOf(start)] = start + track.childElementCount;
  }
  for (const button of limits) {
    button.setAttribute('aria-pressed', String(Number(button.value) === limit));
  }
  result.querySelector('strong').textContent = Math.max(...available) + ' time units';
  result.querySelector('span').textContent = explanations[limit];
}

for (const button of limits) {
  button.addEventListener('click', () => schedule(Number(button.value)));
}
controls.hidden = false;
