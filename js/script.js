"use strict";

// Get the total price display element
let totalElement = document.querySelector(".total");

// Get all product cards
let products = document.querySelectorAll(".list-products .card");

// Function to update total price
function updateTotal() {
  let total = 0;

  // Re-query so that when a product is deleted the price will update
  let products = document.querySelectorAll(".list-products .card");

  products.forEach(function (product) {
    let priceElement = product.querySelector(".unit-price");
    let quantityElement = product.querySelector(".quantity");

    // Change text values to numbers
    let price = parseFloat(priceElement.textContent);
    let quantity = parseInt(quantityElement.textContent);

    // Add values to total
    total += price * quantity;
  });

  // Display updated total
  totalElement.textContent = total + " $";
}

// Loop through each product and attach event listeners
products.forEach(function (product) {
  // Get elements we want to add event listeners to, inside the product
  let quantityElement = product.querySelector(".quantity");
  let plusBtn = product.querySelector(".fa-plus-circle");
  let minusBtn = product.querySelector(".fa-minus-circle");
  let deleteBtn = product.querySelector(".fa-trash-alt");
  let heartBtn = product.querySelector(".fa-heart");

  // Plus Btn to increase quantity
  plusBtn.addEventListener("click", function () {
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
    updateTotal();
  });

  // Minus Btn to decrease quantity
  minusBtn.addEventListener("click", function () {
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 0) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });

  // Delete btn to remove product from the cart
  deleteBtn.addEventListener("click", function () {
    product.remove();
    updateTotal();
  });

  // Heart btn to like products
  heartBtn.addEventListener("click", function () {
    if (heartBtn.style.color === "black") {
      heartBtn.style.color = "red";
    } else {
      heartBtn.style.color = "black";
    }
  });
});

// Initialize total at the start before any button is clicked
updateTotal();
