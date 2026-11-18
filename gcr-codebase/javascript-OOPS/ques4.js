class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} is performing general duties in the ${this.department} department.`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  work() {
    return `${this.name} is managing a team of ${this.teamSize} members in the ${this.department} department.`;
  }
}

console.log(`\n--- Q4: Employee Inheritance & Polymorphism ---`);
const emp = new Employee("Amit", "Engineering");
const mgr = new Manager("Sneha", "Product", 8);

const staffMembers = [emp, mgr];

staffMembers.forEach(staff => {
  console.log(staff.work());
});