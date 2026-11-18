const inventory = [
  { id: 1, name: "Laptop", category: "Electronics", price: 65000, stock: 3 },
  { id: 2, name: "Mouse", category: "Electronics", price: 750, stock: 25 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 4500, stock: 4 },
  { id: 4, name: "Notebook", category: "Stationery", price: 120, stock: 150 },
  { id: 5, name: "Pen", category: "Stationery", price: 25, stock: 2 }
];

const getLowStockProducts = (items) => items.filter(item => item.stock < 5);

const sortProductsByPrice = (items, ascending = true) => {
  return [...items].sort((a, b) => ascending ? a.price - b.price : b.price - a.price);
};

const calculateTotalInventoryValue = (items) => {
  return items.reduce((total, item) => total + (item.price * item.stock), 0);
};

const groupByCategory = (items) => {
  return items.reduce((grouped, item) => {
    if (!grouped[item.category]) {
      grouped[item.category] = [];
    }
    grouped[item.category].push(item);
    return grouped;
  }, {});
};

console.log(`\n--- Q6: E-Commerce Inventory System ---`);
console.log("1. Low Stock Items:", getLowStockProducts(inventory));
console.log("2. Sorted by Price (Ascending):", sortProductsByPrice(inventory, true));
console.log("3. Total Inventory Value: ₹", calculateTotalInventoryValue(inventory));
console.log("4. Grouped by Category:", groupByCategory(inventory));