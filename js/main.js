/* ChatCraft scripts: mobile menu, active link, example conversations, inquiry form. */
document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});

/* ---------- Highlight the section being read ---------- */
const navLinks = [...document.querySelectorAll(".nav-menu ul a")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));

function markActiveLink() {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= 140) current = index;
  });
  if (atBottom) current = sections.length - 1;
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markActiveLink, { passive: true });
markActiveLink();

/* ---------- Example conversations (illustration only, not a real chatbot) ---------- */
const demos = {
  salon: {
    business: "Your salon",
    q1: "Hi! Do you take walk-ins on Saturdays?",
    a1: "We do when a stylist is free. Booking ahead is the safest way to get your time. Would you like to send a request?",
    q2: "Yes, a haircut around 2 pm.",
    a2: "Got it. I'll pass this to the team, and they will confirm with you.",
    summary: "Haircut request, Saturday about 2 pm",
    next: "Staff confirms the booking"
  },
  dental: {
    business: "Your dental clinic",
    q1: "Can I book a cleaning next week?",
    a1: "I can take a request for the front desk. Which day suits you, and is this your first visit?",
    q2: "Tuesday morning. It's my first time.",
    a2: "Thank you. The front desk will contact you to confirm the time and what to bring.",
    summary: "New patient cleaning, Tuesday morning",
    next: "Front desk confirms a slot"
  },
  cafe: {
    business: "Your café",
    q1: "Do you have vegetarian options?",
    a1: "Yes, they are marked on our menu. If you have an allergy, please check with our staff before ordering.",
    q2: "Can I reserve a table for six on Friday?",
    a2: "I can send that request. We'll ask for your preferred time and a contact number.",
    summary: "Table for six, Friday",
    next: "Staff checks availability"
  },
  shop: {
    business: "Your online shop",
    q1: "How long does delivery take?",
    a1: "It depends on your area. Our delivery page lists the usual times for each region.",
    q2: "My order hasn't arrived yet.",
    a2: "Sorry about that. Please share your order number and email so a person can look into it.",
    summary: "Delayed order, customer needs an update",
    next: "Owner checks the courier"
  },
  local: {
    business: "Your service business",
    q1: "Do you repair air conditioners in my area?",
    a1: "Please tell me your neighborhood and what the unit is doing. I'll pass it on so we can confirm coverage.",
    q2: "It's running but not cooling.",
    a2: "Thanks. The team will review this and contact you about a visit.",
    summary: "Air conditioner not cooling, area to confirm",
    next: "Technician calls back"
  }
};

const tabs = [...document.querySelectorAll("[data-demo]")];
const panel = document.getElementById("demo-panel");

function showDemo(tab) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  Object.entries(demos[tab.dataset.demo]).forEach(([field, text]) => {
    panel.querySelector(`[data-field="${field}"]`).textContent = text;
  });
  // Restart the message animation
  panel.querySelectorAll(".msg").forEach((message) => {
    message.style.animationName = "none";
    void message.offsetWidth;
    message.style.animationName = "";
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showDemo(tab));
  tab.addEventListener("keydown", (event) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const target = tabs[(keys[event.key] + tabs.length) % tabs.length];
    target.focus();
    showDemo(target);
  });
});

/* ---------- Inquiry form: prepares an email draft. It does not send anything. ---------- */
const form = document.getElementById("inquiry-form");
const statusBox = document.getElementById("form-status");
const copyButton = document.getElementById("copy-message");
// The address is read from the contact link in index.html
const businessEmail = document.getElementById("business-email").getAttribute("href").replace("mailto:", "");
let preparedMessage = "";

const errorMessages = {
  name: "Enter your name.",
  email: "Enter an email address like name@example.com.",
  message: "Tell us what you need help with."
};

function validateField(id) {
  const field = document.getElementById(id);
  const valid = field.value.trim() !== "" && field.checkValidity();
  field.setAttribute("aria-invalid", String(!valid));
  document.getElementById(`${id}-error`).textContent = valid ? "" : errorMessages[id];
  return valid;
}

Object.keys(errorMessages).forEach((id) => {
  document.getElementById(id).addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") validateField(id);
  });
});

form.querySelector('[type="submit"]').disabled = false;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = Object.keys(errorMessages).filter((id) => !validateField(id));
  if (invalid.length) {
    statusBox.hidden = true;
    document.getElementById(invalid[0]).focus();
    return;
  }
  const data = new FormData(form);
  const subject = `Chatbot inquiry: ${data.get("business")}`;
  const body = [
    `Name: ${data.get("name").trim()}`,
    `Email: ${data.get("email").trim()}`,
    `Business type: ${data.get("business")}`,
    "",
    data.get("message").trim()
  ].join("\n");

  preparedMessage = `To: ${businessEmail}\nSubject: ${subject}\n\n${body}`;
  copyButton.textContent = "Copy message";
  statusBox.hidden = false;
  window.location.href = `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preparedMessage);
    copyButton.textContent = "Copied";
  } catch {
    copyButton.textContent = "Couldn't copy. Please select your text instead.";
  }
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
