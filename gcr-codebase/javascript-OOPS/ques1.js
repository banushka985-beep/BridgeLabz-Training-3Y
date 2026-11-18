class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    if (this.marks.length === 0) return 0;
    const totalMarks = this.marks.reduce((accumulator, currentMark) => accumulator + currentMark, 0);
    return totalMarks / this.marks.length;
  }

  getGrade() {
    const average = this.calculateAverage();
    if (average >= 90) return 'A';
    if (average >= 75) return 'B';
    if (average >= 50) return 'C';
    return 'F';
  }
}

const student1 = new Student("Aarav", [85, 92, 78, 90]);
const student2 = new Student("Priya", [60, 55, 70, 65]);
const student3 = new Student("Rohan", [40, 35, 45, 50]);

console.log(`--- Q1: Student Results ---`);
console.log(`${student1.name} -> Average: ${student1.calculateAverage().toFixed(2)}, Grade: ${student1.getGrade()}`);
console.log(`${student2.name} -> Average: ${student2.calculateAverage().toFixed(2)}, Grade: ${student2.getGrade()}`);
console.log(`${student3.name} -> Average: ${student3.calculateAverage().toFixed(2)}, Grade: ${student3.getGrade()}`);