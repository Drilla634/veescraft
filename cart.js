let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    itemCount += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-details">
        <h4>${item.name}</h4>
        <p>₦${item.price.toLocaleString()}</p>
        <div class="quantity-control">
          <button class="decrease" data-index="${index}">-</button>
          <span>${item.quantity}</span>
          <button class="increase" data-index="${index}">+</button>
        </div>
        <button class="remove-item" data-index="${index}">❌ Remove</button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  cartTotal.textContent = total.toLocaleString();
  cartCount.textContent = itemCount;

  localStorage.setItem("cart", JSON.stringify(cart));

  // Attach events
  document.querySelectorAll(".increase").forEach(btn =>
    btn.addEventListener("click", (e) => {
      cart[e.target.dataset.index].quantity++;
      updateCartDisplay();
    })
  );

  document.querySelectorAll(".decrease").forEach(btn =>
    btn.addEventListener("click", (e) => {
      if (cart[e.target.dataset.index].quantity > 1) {
        cart[e.target.dataset.index].quantity--;
      } else {
        cart.splice(e.target.dataset.index, 1);
      }
      updateCartDisplay();
    })
  );

  document.querySelectorAll(".remove-item").forEach(btn =>
    btn.addEventListener("click", (e) => {
      cart.splice(e.target.dataset.index, 1);
      updateCartDisplay();
    })
  );
}

document.getElementById("confirm-order").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let message = "🛒 *New Order!*\n\n";
  let total = 0;

  cart.forEach(item => {
    message += `🛍 ${item.name} (x${item.quantity}) - ₦${(item.price * item.quantity).toLocaleString()}\n`;
    total += item.price * item.quantity;
  });

  message += `\n💵 *Total:* ₦${total.toLocaleString()}`;
  const phoneNumber = "2348122248623";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});

updateCartDisplay();
