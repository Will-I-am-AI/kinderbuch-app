import test from "node:test";
import assert from "node:assert/strict";
import { books, bookById } from "../data/books.js";

test("library contains all eight available books", () => {
  assert.equal(books.length, 8);
  assert.equal(books.every((book) => book.available), true);
});

test("mystery labyrinth has PDF, 29 pages and quiz", () => {
  const book = bookById("geheimnisvolles-labyrinth");
  assert.equal(book.pdf, "assets/books/die-drei-punkte-geheimnisvolles-labyrinth.pdf");
  assert.equal(book.pages.count, 29);
  assert.equal(book.quiz.length, 3);
});

test("three additional Drei-Punkte stories are complete", () => {
  const expected = [
    ["weihnachtsfall", 31],
    ["band-3-skarabaeus", 18],
    ["band-4-katjas-tagebuch", 29]
  ];
  for (const [id, pages] of expected) {
    const book = bookById(id);
    assert.equal(book.pages.count, pages);
    assert.equal(book.quiz.length, 3);
    assert.match(book.pdf, /^assets\/books\/.+\.pdf$/);
  }
});

test("Hunde-Crew part 1 has PDF, 30 pages and quiz", () => {
  const book = bookById("hunde-crew-1");
  assert.equal(book.pdf, "assets/books/hunde-crew-1.pdf");
  assert.equal(book.pages.count, 30);
  assert.equal(book.quiz.length, 3);
});

test("joke book has PDF, 31 pages and activity quiz", () => {
  const book = bookById("hunde-crew-witzebuch");
  assert.equal(book.pdf, "assets/books/hunde-crew-witzebuch.pdf");
  assert.equal(book.pages.count, 31);
  assert.equal(book.quiz.length, 3);
});
