function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.applyDiscount = function(percent) {
  if (percent < 0 || percent > 100) {
    throw new Error("Invalid discount percentage.");
  }
  const discountAmount = (this.price * percent) / 100;
  return this.price - discountAmount;
};

console.log(`\n--- Q3: Product Discount System ---`);
const prod1 = new Product("Laptop", 50000);
const prod2 = new Product("Headphones", 2000);
const prod3 = new Product("Smartwatch", 5000);

console.log(`${prod1.name} (Original: ₹${prod1.price}) after 10% off: ₹${prod1.applyDiscount(10)}`);
console.log(`${prod2.name} (Original: ₹${prod2.price}) after 20% off: ₹${prod2.applyDiscount(20)}`);
console.log(`${prod3.name} (Original: ₹${prod3.price}) after 15% off: ₹${prod3.applyDiscount(15)}`);

