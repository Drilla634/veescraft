// --- CART FUNCTIONALITY --- //
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.getAttribute("data-id");
    const name = button.getAttribute("data-name");
    const price = parseInt(button.getAttribute("data-price")); // ✅ Ensure it's a number

    // Check if product already exists
    const existing = cart.find(item => item.id === id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ id, name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart 🛒`);
    displayCart(); // ✅ Update cart instantly
  });
});

// --- REMOVE ITEM FUNCTION --- //
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// --- DISPLAY CART ITEMS --- //
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (cartItems) {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
      cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
      cart.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <p>${item.name} - ₦${item.price.toLocaleString()} x ${item.quantity}</p>
          <button class="btn remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
        `;
        cartItems.appendChild(div);
      });
    }

    // ✅ Fix NaN
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) cartTotal.textContent = total.toLocaleString();

    localStorage.setItem("cartTotal", total);
  }
}

// --- DISPLAY CHECKOUT TOTAL --- //
function displayCheckout() {
  const checkoutTotal = document.getElementById("checkout-total");
  if (checkoutTotal) {
    const total = localStorage.getItem("cartTotal") || 0;
    checkoutTotal.textContent = parseInt(total).toLocaleString();
  }
}

// --- HANDLE CHECKOUT FORM --- //
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;
    const total = localStorage.getItem("cartTotal") || 0;

    // Prepare order details
    let orderText = `🛍 *New Order from Vee's Craft* 🛍\n\n`;
    orderText += `👤 Name: ${name}\n`;
    orderText += `📍 Address: ${address}\n`;
    orderText += `📞 Phone: ${phone}\n\n`;
    orderText += `🛒 *Items Ordered:*\n`;

    cart.forEach(item => {
      orderText += `- ${item.name} (₦${item.price.toLocaleString()} x ${item.quantity})\n`;
    });

    orderText += `\n💰 *Total:* ₦${parseInt(total).toLocaleString()}\n\n`;
    orderText += `Please confirm my order ✅`;

    // Redirect to WhatsApp with order details
    const whatsappNumber = "2348122248623"; // ✅ Your WhatsApp number
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText)}`;
    window.location.href = whatsappURL;

    // Clear cart
    localStorage.removeItem("cart");
    localStorage.removeItem("cartTotal");
    checkoutForm.reset();
  });
}

// --- INIT --- //
displayCart();
displayCheckout();
X