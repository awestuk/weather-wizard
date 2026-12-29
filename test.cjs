const { test } = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const { choices, skies, eta, atStage } = new Function(
  fs.readFileSync('src/model.js', 'utf8') + ';return {choices,skies,eta,atStage}',
)();
test('One sky can precede two outcomes', () => {
  assert.deepEqual(atStage(skies[0], 0), atStage(skies[2], 0));
  assert.notEqual(skies[0].answer, skies[2].answer);
});
test('All observations are in time order, and clocks match the illustrative rain timing', () => {
  for (const s of skies) {
    assert.ok(choices[s.answer]);
    for (let i = 1; i <= 1000; i++) assert.ok(atStage(s, i / 200).time > atStage(s, (i - 1) / 200).time);
    if (s.distance) assert.equal(s.clues[3][0], s.distance / s.speed);
  }
});
test('Time increases for an oblique approach and a parallel track stays away', () => {
  assert.ok(Math.abs(eta(210, 35, 60)[0] - 9.6) < 1e-5);
  assert.equal(eta(210, 35, 90), null);
});
