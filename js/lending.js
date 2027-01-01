// Dates are text like 2027-01-10. UTC keeps the day count right in every time zone.
function addDays(date, days) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);
}

const LOAN_DAYS = 14;
const FINE_PER_DAY = 2;
const MAX_BOOKS = 3;
const same = (a, b) => a.toLowerCase() === b.toLowerCase();

// book: { title, copies }
function checkBook(book, books) {
  if (!book.title) return "Enter a title.";
  if (!Number.isInteger(book.copies) || book.copies < 1) return "Enter 1 copy or more.";
  return books.some((b) => same(b.title, book.title)) ? "This title is already in the list." : "";
}

// loans holds only the books that are out: { member, title, date }
function copiesLeft(book, loans) {
  return book.copies - loans.filter((l) => l.title === book.title).length;
}

function checkLoan(member, book, loans) {
  if (!member) return "Enter the name of the member.";
  if (!book) return "Add a book first.";
  const own = loans.filter((l) => same(l.member, member));
  if (own.some((l) => l.title === book.title)) return `${member} already has this book.`;
  if (own.length >= MAX_BOOKS) return `${member} already has ${MAX_BOOKS} books.`;
  return copiesLeft(book, loans) > 0 ? "" : "No copy is left.";
}

function dueDate(loan) {
  return addDays(loan.date, LOAN_DAYS);
}

function fine(loan, today) {
  const late = (Date.parse(today) - Date.parse(dueDate(loan))) / 86400000;
  return Math.max(0, late) * FINE_PER_DAY;
}

if (typeof module !== "undefined") module.exports = { checkBook, copiesLeft, checkLoan, dueDate, fine };
