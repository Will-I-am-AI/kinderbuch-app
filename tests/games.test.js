import test from "node:test";
import assert from "node:assert/strict";
import { mazeChallenge, mazeDirectionBetween, mazeLevels, mazeMove, mazePositionOf, mazeStarKeys } from "../lib/games.js";
import { bottiAnswer } from "../lib/botti.js";

test("each maze has a start, goal and three challenges", () => {
  for (const level of mazeLevels) {
    const start = mazePositionOf(level, "S");
    const goal = mazePositionOf(level, "G");
    const stars = mazeStarKeys(level);
    assert.ok(start);
    assert.ok(goal);
    assert.equal(stars.length, 3);
    assert.equal(level.challenges.length, 3);
    assert.ok(mazeChallenge(level, stars[0]));
    const open = [start];
    const visited = new Set([`${start.row}:${start.column}`]);
    while (open.length) {
      const current = open.shift();
      for (const direction of ["up", "down", "left", "right"]) {
        const move = mazeMove(level, current, direction);
        const key = `${move.position.row}:${move.position.column}`;
        if (move.moved && !visited.has(key)) { visited.add(key); open.push(move.position); }
      }
    }
    assert.equal(visited.has(`${goal.row}:${goal.column}`), true);
    assert.equal(stars.every((key) => visited.has(key)), true);
  }
});

test("maze movement blocks walls and accepts adjacent paths", () => {
  const level = mazeLevels[0];
  const start = mazePositionOf(level, "S");
  assert.equal(mazeMove(level, start, "up").hitWall, true);
  const right = mazeMove(level, start, "right");
  assert.equal(right.moved, true);
  assert.equal(mazeDirectionBetween(start, right.position), "right");
});

test("Botti gives hints before a math answer", () => {
  const result = bottiAnswer("Was ist 48 + 27?", { grade: "3. Klasse" });
  assert.match(result.hint, /Zehner/);
  assert.equal(result.answer, "75");
});

test("Botti has game knowledge and an honest offline fallback", () => {
  assert.match(bottiAnswer("Wie grabe ich im Goldkugelspiel?").hint, /glatte Kurven/);
  assert.match(bottiAnswer("Was bedeutet Photosynthese genau?").answer, /Online-Wissensdienst/);
});

