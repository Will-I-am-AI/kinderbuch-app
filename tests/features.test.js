import test from "node:test";
import assert from "node:assert/strict";
import { adventStatus, completedLines, easterSunday, fairQuizAward, getEasterEvent, getSeason, moderateChildPost, quizStars, shouldAskForFeedback, validateNickname } from "../lib/features.js";

test("seasonal themes include Advent and Halloween", () => {
  assert.equal(getSeason(new Date(2026, 11, 5)), "advent");
  assert.equal(getSeason(new Date(2026, 9, 31)), "halloween");
  assert.equal(getSeason(new Date(2026, 5, 1)), "summer");
});

test("Advent unlocks only elapsed December doors", () => {
  assert.deepEqual(adventStatus(new Date(2026, 11, 5)), { active: true, year: 2026, unlocked: 5 });
  assert.equal(adventStatus(new Date(2026, 10, 30)).active, false);
});

test("Easter search has exactly 24 active days before Easter", () => {
  const easter = easterSunday(2027);
  const first = new Date(easter); first.setDate(first.getDate() - 24);
  const last = new Date(easter); last.setDate(last.getDate() - 1);
  assert.equal(getEasterEvent(first).day, 1);
  assert.equal(getEasterEvent(last).day, 24);
  assert.equal(getEasterEvent(easter).active, false);
});

test("puzzle finds full rows and columns", () => {
  const board = Array(64).fill(0);
  for (let i = 0; i < 8; i += 1) board[i] = 1;
  for (let row = 0; row < 8; row += 1) board[row * 8 + 3] = 1;
  assert.deepEqual(completedLines(board), { rows: [0], columns: [3] });
});

test("feedback is requested after first and every fifth exit", () => {
  assert.equal(shouldAskForFeedback(1), true);
  assert.equal(shouldAskForFeedback(4), false);
  assert.equal(shouldAskForFeedback(5), true);
  assert.equal(shouldAskForFeedback(10), true);
});

test("quiz stars are proportional and repeat attempts only add improvements", () => {
  assert.equal(quizStars(4, 5), 4);
  assert.equal(fairQuizAward(3, 5, 5), 2);
  assert.equal(fairQuizAward(5, 5, 5), 0);
});

test("profiles use short fantasy names", () => {
  assert.deepEqual(validateNickname("  Lese-Fuchs  "), { ok: true, value: "Lese-Fuchs" });
  assert.equal(validateNickname("meine Adresse").ok, false);
  assert.equal(validateNickname("x").ok, false);
});

test("child posts reject contact details", () => {
  assert.equal(moderateChildPost("Das Kapitel mit Amy war spannend!").ok, true);
  assert.equal(moderateChildPost("Schreib mir auf test@example.com").ok, false);
  assert.equal(moderateChildPost("Mein TikTok ist punkt123").ok, false);
});
