const test = require("node:test");
const assert = require("node:assert");
const { checkBook, copiesLeft, checkLoan, dueDate, fine } = require("../js/lending.js");

const loan = { member: "Meera", title: "Kural", date: "2027-01-01" };
const kural = { title: "Kural", copies: 1 };

test("no fine on the due date, ₹2 for each day after it", () => {
  assert.strictEqual(dueDate(loan), "2027-01-15");
  assert.strictEqual(fine(loan, "2027-01-05"), 0);
  assert.strictEqual(fine(loan, "2027-01-15"), 0);
  assert.strictEqual(fine(loan, "2027-01-16"), 2);
  assert.strictEqual(fine(loan, "2027-01-18"), 6);
});

test("the only copy cannot be lent twice", () => {
  assert.strictEqual(copiesLeft(kural, [loan]), 0);
  assert.strictEqual(checkLoan("Kavin", kural, [loan]), "No copy is left.");
  assert.strictEqual(checkLoan("Kavin", kural, []), "");
});

test("a member has three books at most", () => {
  const loans = ["A", "B", "C"].map((title) => ({ ...loan, title }));
  assert.strictEqual(checkLoan("meera", kural, loans), "meera already has 3 books.");
  assert.strictEqual(checkLoan("Meera", kural, loans.slice(1)), "");
});

test("nobody gets two copies of the same title", () => {
  assert.strictEqual(checkLoan("Meera", { ...kural, copies: 5 }, [loan]), "Meera already has this book.");
});

test("a wrong book is refused", () => {
  assert.strictEqual(checkBook({ title: "kural", copies: 1 }, [kural]), "This title is already in the list.");
  assert.strictEqual(checkBook({ title: "New", copies: 0 }, []), "Enter 1 copy or more.");
});
