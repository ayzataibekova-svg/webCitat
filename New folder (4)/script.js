// Free API for random quotes:
// Example response:
// { id: 24, quote: "...", author: "..." }
const API_URL = "https://dummyjson.com/quotes/random";

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const button = document.getElementById("btn");
const errorEl = document.getElementById("error");

async function loadQuote() {
  errorEl.textContent = "";
  quoteTextEl.textContent = "Loading...";
  quoteAuthorEl.textContent = "—";
  button.disabled = true;

  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Network error: " + res.status);
    }

    const data = await res.json();

    // API gives { quote: "...", author: "..." }
    quoteTextEl.textContent = data.quote;
    quoteAuthorEl.textContent = "— " + data.author;

  } catch (err) {
    errorEl.textContent = "Failed to load the quote.";
    quoteTextEl.textContent = "Error.";
    quoteAuthorEl.textContent = "—";
    console.error(err);
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", loadQuote);

// Load the first quote on page load
loadQuote();
