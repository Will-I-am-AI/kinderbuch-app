import test from "node:test";
import assert from "node:assert/strict";
import { books, bookById } from "../data/books.js";

test("library contains all four available books", () => {
  assert.equal(books.length, 4);
  assert.equal(books.every((book) => book.available), true);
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
