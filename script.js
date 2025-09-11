let cart = [];

function goToShop() {
  document.getElementById("landing").style.display = "none";
  document.getElementById("shop").style.display = "block";
}

function addToCart(product, price) {
  cart.push({ product, price });
  updateCart();
}

function updateCart() {
  let cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.product} - ₦${item.price}</span>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("cart-total").innerText = `Total: ₦${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function confirmOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let message = "🛍️ *New Order from VeesCraft* 🛍️\n\n";
  let total = 0;

  cart.forEach(item => {
    message += `- ${item.product}: ₦${item.price}\n`;
    total += item.price;
  });

  message += `\n💖 *Total:* ₦${total}`;

  let encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/2348122248623?text=${encodedMessage}`, "_blank");
}
