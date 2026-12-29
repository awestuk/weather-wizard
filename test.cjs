const { test } = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const { choices, skies, eta, atStage, rainHere } = new Function(
  fs.readFileSync('src/model.js', 'utf8') + ';return {choices,skies,eta,atStage,rainHere}',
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
test('No future rain report before the band reaches the viewer', () => {
  for (const i of [0, 1]) {
    const s = skies[i];
    for (const p of [2, 2.5, 2.999]) {
      assert.equal(atStage(s, p).clue, s.clues[2]);
      assert.equal(rainHere(i, p), 0);
    }
    assert.ok(rainHere(i, 3) > 0);
    assert.equal(atStage(s, 3).time - s.hour, s.distance / s.speed);
  }
  for (const p of [0, 1, 2, 3, 4, 5]) assert.equal(rainHere(2, p), 0);
});
