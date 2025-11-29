/* ===========================================================
   script.js — Assignment 3
   Author: Khalid Al-Anazi
   Purpose: Add interactivity, theme memory, search, API integration, and advanced logic.
   =========================================================== */

// ----------- GREETING MESSAGE -----------
const greeting = document.getElementById("greeting");

// Function to update greeting text based on time of day
function updateGreeting() {
  const hour = new Date().getHours();
  let message = "Hi, I'm Khalid 👋";

  if (hour >= 5 && hour < 12) {
    message = "Good morning, I'm Khalid ☀️";
  } else if (hour >= 12 && hour < 18) {
    message = "Good afternoon, I'm Khalid 🌤️";
  } else {
    message = "Good evening, I'm Khalid 🌙";
  }

  greeting.textContent = message;
}

updateGreeting(); // Run once at load


// ----------- WELCOME MESSAGE (STATE: REMEMBER VISITOR NAME) -----------
const welcomeMessage = document.getElementById("welcome-message");
const savedName = localStorage.getItem("visitorName");

if (welcomeMessage && savedName) {
  welcomeMessage.textContent = `Welcome back, ${savedName}! 👋`;
}

// ----------- DARK/LIGHT THEME TOGGLE -----------
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Load theme from localStorage if saved
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.setAttribute("aria-pressed", "true");
}

// When user clicks the toggle button
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");

  // Save preference
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.setAttribute("aria-pressed", isDark);
});


// ----------- PROJECT LIST: SEARCH + FILTER + SORT -----------
const searchBar = document.getElementById("search-bar");
const projects = Array.from(document.querySelectorAll(".project"));
const projectList = document.getElementById("project-list");
const emptyMsg = document.getElementById("empty-message");
const filterSelect = document.getElementById("filter-category");
const sortSelect = document.getElementById("sort-order");

function applyProjectFilters() {
  const query = (searchBar?.value || "").toLowerCase();
  const selectedCategory = filterSelect ? filterSelect.value : "all";
  const sortOrder = sortSelect ? sortSelect.value : "newest";

  let visibleCount = 0;

  // Filter by search text + category
  const visibleProjects = projects.filter((proj) => {
    const title = proj.querySelector("h3").textContent.toLowerCase();
    const category = proj.dataset.category || "all";
    const matchesSearch = title.includes(query);
    const matchesCategory = selectedCategory === "all" || category === selectedCategory;

    // We only hide/show later; here we just decide if logic passes
    return matchesSearch && matchesCategory;
  });

  // Sort by date attribute
  visibleProjects.sort((a, b) => {
    const dateA = new Date(a.dataset.date || "2025-01-01");
    const dateB = new Date(b.dataset.date || "2025-01-01");
    if (sortOrder === "newest") {
      return dateB - dateA;
    }
    return dateA - dateB;
  });

  // First hide all projects
  projects.forEach((proj) => {
    proj.style.display = "none";
  });

  // Then show only the ones that passed filters, in sorted order
  visibleProjects.forEach((proj) => {
    proj.style.display = "block";
    projectList.appendChild(proj);
    visibleCount++;
  });

  // Show "No projects found" if nothing matches
  if (emptyMsg) {
    emptyMsg.classList.toggle("hidden", visibleCount > 0);
  }
}

// Wire up events
if (searchBar) {
  searchBar.addEventListener("input", applyProjectFilters);
}
if (filterSelect) {
  filterSelect.addEventListener("change", applyProjectFilters);
}
if (sortSelect) {
  sortSelect.addEventListener("change", applyProjectFilters);
}

// Run once on load
applyProjectFilters();


// ----------- CONTACT FORM VALIDATION -----------
const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop real submission for this demo

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    statusMsg.textContent = "⚠️ Please fill out all fields.";
    statusMsg.style.color = "red";
    return;
  }

  // Basic email validation
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailPattern.test(email)) {
    statusMsg.textContent = "⚠️ Enter a valid email.";
    statusMsg.style.color = "red";
    return;
  }

  // Simulate "sending" with a loading message
  statusMsg.textContent = "⏳ Sending...";
  statusMsg.style.color = "var(--purple)";

  setTimeout(() => {
    statusMsg.textContent = "✅ Message sent successfully!";
    statusMsg.style.color = "green";

    // Save visitor name in localStorage for a friendly welcome next time
    localStorage.setItem("visitorName", name);
    if (welcomeMessage) {
      welcomeMessage.textContent = `Welcome back, ${name}! 👋`;
    }

    form.reset();
  }, 1500);
});


// ----------- DEVELOPER QUOTE (API INTEGRATION) -----------
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteStatus = document.getElementById("quote-status");
const newQuoteBtn = document.getElementById("new-quote-btn");

async function fetchQuote() {
  if (!quoteText || !quoteAuthor) return;

  quoteStatus.textContent = "Contacting quotes API…";
  quoteText.textContent = "Loading inspirational quote…";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch("https://api.quotable.io/random?tags=technology|famous-quotes");
    if (!response.ok) {
      throw new Error("API returned an error status");
    }
    const data = await response.json();
    quoteText.textContent = data.content;
    quoteAuthor.textContent = data.author ? `— ${data.author}` : "";
    quoteStatus.textContent = "Quote loaded successfully ✅";
  } catch (error) {
    console.error("Error fetching quote:", error);
    quoteText.textContent = "Sorry, I could not load a quote right now.";
    quoteAuthor.textContent = "";
    quoteStatus.textContent = "Please check your internet connection or try again later.";
  }
}

if (newQuoteBtn) {
  newQuoteBtn.addEventListener("click", fetchQuote);
}

// Fetch one quote when the page first loads
fetchQuote();


// ----------- FADE-IN ANIMATION ON SCROLL -----------
const fadeElems = document.querySelectorAll(".fade");

function handleScroll() {
  fadeElems.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll(); // Run once at start


// ----------- FOOTER YEAR UPDATE -----------
document.getElementById("year").textContent = new Date().getFullYear();
