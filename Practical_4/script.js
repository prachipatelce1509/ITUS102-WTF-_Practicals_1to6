const message = document.getElementById("liveMessage");
const cart = [];
const productCards = document.getElementsByClassName("product");
const allHeadings = document.getElementsByTagName("h2");
console.log("Products:", productCards.length, "Section headings:", allHeadings.length);

// querySelector and querySelectorAll select individual and grouped elements.
const productArea = document.querySelector("#products");
const addButtons = document.querySelectorAll(".add");

document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  message.textContent = document.body.classList.contains("dark") ? "Dark theme enabled." : "Light theme enabled.";
});

function renderCart() {
  const list = document.getElementById("cartItems");
  document.getElementById("cartCount").textContent = cart.length;
  list.innerHTML = "";
  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty.";
    list.appendChild(empty);
    return;
  }
  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", function () {
      const index = cart.indexOf(item);
      if (index !== -1) cart.splice(index, 1);
      renderCart();
    });
    li.appendChild(remove);
    list.appendChild(li);
  });
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cart.push(button.dataset.product);
    renderCart();
    message.textContent = button.dataset.product + " added to cart.";
  });
});

document.getElementById("clearCart").addEventListener("click", function () {
  cart.length = 0;
  renderCart();
  message.textContent = "Cart cleared.";
});

// keyup provides live search feedback and hides non-matching cards.
document.getElementById("search").addEventListener("keyup", function (event) {
  const query = event.target.value.trim().toLowerCase();
  productCards.length; // demonstrates getElementsByClassName collection
  productArea.querySelectorAll(".product").forEach(function (card) {
    card.classList.toggle("hidden", !card.dataset.name.includes(query));
  });
  message.textContent = query ? "Showing products matching: " + query : "Showing all products.";
});

document.getElementById("feedback").addEventListener("keydown", function (event) {
  if (event.key === "Enter") document.getElementById("sendFeedback").click();
});
document.getElementById("sendFeedback").addEventListener("click", function () {
  const value = document.getElementById("feedback").value.trim();
  document.getElementById("feedbackResult").textContent = value ? "Thanks! You wrote: " + value : "Please type a message first.";
});

document.getElementById("addOffer").addEventListener("click", function () {
  const offer = document.createElement("aside");
  offer.className = "offer";
  offer.textContent = "Today's offer: Free delivery on demo orders over ₹999!";
  const area = document.getElementById("offerArea");
  if (area.firstElementChild) area.replaceChild(offer, area.firstElementChild);
  else area.appendChild(offer);
  offer.style.padding = "12px";
  offer.style.background = "#e4f5e8";
  offer.style.marginTop = "10px";
  offer.addEventListener("dblclick", function () { offer.remove(); });
});

// Mouse events: highlight a product on hover and restore it on exit.
productCards[0].addEventListener("mouseover", function () { this.style.outline = "3px solid #e59a43"; });
productCards[0].addEventListener("mouseout", function () { this.style.outline = "none"; });

// change event example on the search field.
document.getElementById("search").addEventListener("change", function () {
  message.textContent = "Search updated.";
});
