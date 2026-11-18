const menuPrices = {
  "Burger": 150,
  "Pizza": 350,
  "Pasta": 250,
  "Coke": 60,
  "Fries": 100
};

function calculateBill(orderItems) {
  try {
    const prices = orderItems.map(item => {
      if (!(item in menuPrices)) {
        throw new Error(`Item "${item}" is not available on the menu.`);
      }
      return menuPrices[item];
    });

    const totalBill = prices.reduce((sum, price) => sum + price, 0);
    return totalBill;

  } catch (error) {
    console.error(`[Order Error Captured]: ${error.message}`);
    return null; 
  }
}

console.log(`\n--- Q2: Online Food Ordering ---`);
const validOrder = ["Burger", "Coke", "Fries"];
console.log(`Valid Order Total: ₹${calculateBill(validOrder)}`);

const invalidOrder = ["Burger", "Sushi", "Coke"]; 
console.log(`Invalid Order Result:`, calculateBill(invalidOrder));