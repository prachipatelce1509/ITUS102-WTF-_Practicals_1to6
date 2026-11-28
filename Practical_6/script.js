const offers = [
  "Early bird offer: save 10% on selected weekend packages.",
  "Pack light and explore more – free itinerary planning on demo bookings.",
  "Group travel idea: invite friends and plan a shared escape."
];
let offerIndex = 0;
const promoText = document.getElementById("promoText");
const statusText = document.getElementById("status");
const packageArea = document.getElementById("packages");
const destinationSelect = document.getElementById("destination");

// setTimeout shows a delayed welcome message; setInterval rotates offers.
setTimeout(function () {
  promoText.textContent = offers[offerIndex];
}, 1200);

const offerTimer = setInterval(function () {
  offerIndex = (offerIndex + 1) % offers.length;
  promoText.textContent = offers[offerIndex];
}, 8000);

document.getElementById("nextOffer").addEventListener("click", function () {
  offerIndex = (offerIndex + 1) % offers.length;
  promoText.textContent = offers[offerIndex];
});

// Callback example: run a task after a short delay.
function runWithCallback(taskName, callback) {
  statusText.textContent = taskName + "…";
  setTimeout(function () { callback(); }, 300);
}

function renderPackages(packages) {
  const selected = destinationSelect.value;
  const filtered = selected ? packages.filter(function (item) {
    return item.destination === selected;
  }) : packages;
  packageArea.innerHTML = "";
  if (filtered.length === 0) {
    packageArea.textContent = "No packages found for this destination.";
    return;
  }
  filtered.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "package";
    const icon = document.createElement("div");
    icon.className = "emoji";
    icon.textContent = item.emoji;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    const details = document.createElement("p");
    details.textContent = item.destination + " • " + item.days + " days";
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "From ₹" + item.price.toLocaleString("en-IN");
    const save = document.createElement("button");
    save.textContent = "Choose " + item.destination;
    save.addEventListener("click", function () {
      destinationSelect.value = item.destination;
      localStorage.setItem("wanderGoDestination", item.destination);
      renderPackages(packages);
      document.getElementById("savedStatus").textContent = item.destination + " saved as your preference.";
    });
    card.append(icon, title, description, details, price, save);
    packageArea.appendChild(card);
  });
}

// Fetch API reads the supplied local JSON file. Run through Live Server or localhost.
async function loadPackages() {
  statusText.textContent = "Loading packages…";
  packageArea.textContent = "";
  try {
    const response = await fetch("packages.json");
    if (!response.ok) throw new Error("Could not load package data (HTTP " + response.status + ").");
    const packages = await response.json();
    window.allPackages = packages;
    renderPackages(packages);
    statusText.textContent = "Loaded " + packages.length + " packages.";
  } catch (error) {
    statusText.textContent = "Unable to load packages.";
    packageArea.textContent = error.message + " Start a local server (for example, VS Code Live Server) and try again.";
  }
}

destinationSelect.addEventListener("change", function () {
  if (window.allPackages) renderPackages(window.allPackages);
});
document.getElementById("reload").addEventListener("click", function () {
  runWithCallback("Refreshing travel packages", loadPackages);
});
document.getElementById("saveDestination").addEventListener("click", function () {
  if (!destinationSelect.value) {
    document.getElementById("savedStatus").textContent = "Choose a destination first.";
    return;
  }
  localStorage.setItem("wanderGoDestination", destinationSelect.value);
  document.getElementById("savedStatus").textContent = destinationSelect.value + " saved in Local Storage.";
});

// Local Storage persists after closing the browser; Session Storage lasts for this tab session.
const savedDestination = localStorage.getItem("wanderGoDestination");
if (savedDestination) {
  destinationSelect.value = savedDestination;
  document.getElementById("savedStatus").textContent = "Restored saved destination: " + savedDestination;
}
let visits = Number(sessionStorage.getItem("wanderGoVisits") || "0") + 1;
sessionStorage.setItem("wanderGoVisits", String(visits));
document.getElementById("sessionInfo").textContent = "This tab has been opened/reloaded " + visits + " time(s) in the current session.";
document.getElementById("clearSession").addEventListener("click", function () {
  sessionStorage.removeItem("wanderGoVisits");
  document.getElementById("sessionInfo").textContent = "Session note cleared. Reload to start a new count.";
});

loadPackages();
