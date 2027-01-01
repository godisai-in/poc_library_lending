// Reads and writes everything in this browser. Nothing is sent anywhere.
const STORE_KEY = "poc_library_lending";

function loadData() {
  const saved = localStorage.getItem(STORE_KEY);
  return saved ? JSON.parse(saved) : { books: [], loans: [] };
}

function saveData(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}
