// Free API for random quotes:
// Example response:
// { id: 1, quote: "Some quote", author: "Some Author" }
const API_URL = "https://dummyjson.com/quotes/random";

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const button = document.getElementById("btn");
const errorEl = document.getElementById("error");

async function loadQuote() {
  // Clear previous error
  errorEl.textContent = "";
  errorEl.classList.add("hidden");

  // Show loading state
  quoteTextEl.textContent = "Loading...";
  quoteAuthorEl.textContent = "—";

  button.disabled = true;

  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Network error: " + res.status);
    }

    const data = await res.json();
    // Expected: { quote: "...", author: "..." }

    const text = data.quote;
    const author = data.author;

    if (typeof text !== "string" || text.trim() === "") {
      throw new Error("Invalid API response");
    }

    quoteTextEl.textContent = text;
    quoteAuthorEl.textContent = author ? "— " + author : "— Unknown author";
  } catch (err) {
    console.error("Error loading quote:", err);
    errorEl.textContent = "Failed to load quote. Please try again.";
    errorEl.classList.remove("hidden");
    quoteTextEl.textContent = "Error.";
    quoteAuthorEl.textContent = "—";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", loadQuote);

// Load first quote on page load
loadQuote();
