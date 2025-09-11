// Load cart items on checkout page
document.addEventListener("DOMContentLoaded", () => {
  const checkoutItems = document.getElementById("checkout-items");
  const checkoutTotal = document.getElementById("checkout-total");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;

  if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
    checkoutTotal.textContent = "₦0";
    return;
  }

  cart.forEach(item => {
    let itemDiv = document.createElement("div");
    itemDiv.classList.add("checkout-item");
    itemDiv.innerHTML = `
      <p>${item.name} (x${item.quantity}) - ₦${item.price * item.quantity}</p>
    `;
    checkoutItems.appendChild(itemDiv);

    total += item.price * item.quantity;
  });

  checkoutTotal.textContent = `₦${total.toLocaleString()}`;
});

// Paystack payment integration
document.getElementById("paystack-btn").addEventListener("click", function() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Calculate total again (safety check)
  let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const email = document.getElementById("email").value;
  if (!email) {
    alert("Please enter your email before proceeding.");
    return;
  }

  const handler = PaystackPop.setup({
    key: "pk_test_7d862b0f1e683b25b52ade2c705e0a837f4c99f4", // Your Paystack public test key
    email: email,
    amount: total * 100, // Convert to kobo
    currency: "NGN",
    callback: function(response) {
      alert("Payment successful! Reference: " + response.reference);
      localStorage.removeItem("cart"); // Clear cart
      window.location.href = "index.html"; // Redirect to home
    },
    onClose: function() {
      alert("Payment window closed.");
    }
  });
  handler.openIframe();
});
