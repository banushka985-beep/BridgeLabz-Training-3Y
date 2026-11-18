class BankAccount {
  #balance = 0;

  constructor(initialBalance = 0) {
    if (initialBalance > 0) {
      this.#balance = initialBalance;
    }
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be greater than zero.");
    }
    if (amount > this.#balance) {
      throw new Error(`Insufficient balance! Current balance: ₹${this.#balance}, Requested: ₹${amount}`);
    }
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}
console.log(`\n--- Q7: Banking Application ---`);
const myAccount = new BankAccount(1000);

try {
  console.log(`Initial Balance: ₹${myAccount.getBalance()}`);
  console.log(`Deposited ₹500. New Balance: ₹${myAccount.deposit(500)}`);
  console.log(`Withdrew ₹300. New Balance: ₹${myAccount.withdraw(300)}`);
  console.log(`Attempting to withdraw ₹3000...`);
  myAccount.withdraw(3000);

} catch (error) {
  console.error(`[Banking Error Captured]: ${error.message}`);
}

console.log(`Final Safe Balance: ₹${myAccount.getBalance()}`);