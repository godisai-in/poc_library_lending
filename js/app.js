// Connects the page to the rules. The rules themselves are in the other files.
const data = loadData();

onSubmit("book-form", (form) => {
  const book = { title: form.get("title").trim(), copies: Number(form.get("copies")) };
  const problem = checkBook(book, data.books);
  if (!problem) data.books.push(book);
  return problem;
});

onSubmit("loan-form", (form) => {
  const member = form.get("member").trim();
  const book = data.books.find((b) => b.title === form.get("title"));
  const problem = checkLoan(member, book, data.loans);
  if (!problem) data.loans.push({ member, title: book.title, date: TODAY });
  return problem;
});

function draw() {
  fillSelect("title", data.books.map((b) => ({ label: `${b.title} (${copiesLeft(b, data.loans)} left)`, value: b.title })));
  fill("books", data.books.map((b) => row(`${b.title}: ${copiesLeft(b, data.loans)} of ${b.copies} here`)), "No books yet.");
  const sorted = [...data.loans].sort((a, b) => a.date.localeCompare(b.date));
  fill("loans", sorted.map((l) => {
    const due = fine(l, TODAY);
    return row(`${l.title}, ${l.member}: due ${dueDate(l)}${due ? `, late, ₹${due} so far` : ""}`,
      button("Returned", change(() => {
        data.loans = data.loans.filter((other) => other !== l);
        return due ? `${l.title} is back. The fine is ₹${due}.` : `${l.title} is back. No fine.`;
      })));
  }), "Nothing is lent.");
}

draw();
