
let customerName = prompt("Enter customer name:");

let n = Number(prompt("Enter number of products:"));

let totalAmount = 0;
let totalQuantity = 0;

// Accept product details
for (let i = 1; i <= n; i++) {

    console.log("Product " + i);

    let productName = prompt("Enter product name:");
    let price = Number(prompt("Enter product price:"));
    let quantity = Number(prompt("Enter quantity:"));

    let productTotal = price * quantity;

    totalAmount = totalAmount + productTotal;
    totalQuantity = totalQuantity + quantity;

    console.log("Product: " + productName);
    console.log("Product Total: Rs. " + productTotal);
}

// Calculate discount
let discount = 0;

if (totalAmount < 1000) {
    discount = 0;
}
else if (totalAmount < 5000) {
    discount = totalAmount * 0.05;
}
else if (totalAmount < 10000) {
    discount = totalAmount * 0.10;
}
else {
    discount = totalAmount * 0.15;
}

// Additional discount
let additionalDiscount = 0;

if (totalQuantity > 5) {
    additionalDiscount = 100;
}

// Calculate final amount
let finalAmount = totalAmount - discount - additionalDiscount;

// Customer category
let category;

if (finalAmount > 10000) {
    category = "Premium Customer";
}
else {
    category = "Regular Customer";
}

// Display bill summary
console.log("\n===== SHOPPING BILL =====");

console.log("Customer Name: " + customerName);
console.log("Total Products: " + totalQuantity);
console.log("Total Amount: Rs. " + totalAmount);
console.log("Discount: Rs. " + discount);
console.log("Additional Discount: Rs. " + additionalDiscount);
console.log("Final Amount: Rs. " + finalAmount);
console.log("Customer Category: " + category);
