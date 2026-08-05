//  Update cart count and show feedback
let cartCount = 0;

function addToCart(productName) {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;

    // Show temporary alert
    const message = document.createElement("div");
    message.textContent = `${productName} added to cart!`;
    message.style.position = "fixed";
    message.style.top = "20px";
    message.style.right = "20px";
    message.style.background = "#2ecc71";
    message.style.color = "white";
    message.style.padding = "10px";
    message.style.borderRadius = "5px";
    message.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";
    document.body.appendChild(message);

    setTimeout(() => {
        document.body.removeChild(message);
    }, 2000);
}

// Form validation on checkout
function validateCheckoutForm(event) {
    const name = document.getElementById("fullname").value.trim();
    const address = document.getElementById("address").value.trim();
    const card = document.getElementById("card").value.trim();

    if (!name || !address || !card) {
        alert("Please fill in all required fields.");
        event.preventDefault(); // Stop form from submitting
    }
}
