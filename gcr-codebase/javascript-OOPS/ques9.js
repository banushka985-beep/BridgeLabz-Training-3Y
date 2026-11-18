class FitnessAnalytics {
  constructor(workoutData) {
    if (!Array.isArray(workoutData) || workoutData.length === 0) {
      throw new Error("Dataset is empty or invalid.");
    }
    this.workoutData = workoutData;
  }
  getActiveUsers() {
    return this.workoutData.filter(userObj => userObj.steps > 7000);
  }
  getAverageCalories() {
    const totalCalories = this.workoutData.reduce((sum, userObj) => sum + userObj.calories, 0);
    return totalCalories / this.workoutData.length;
  }
  getUserSummary() {
    return this.workoutData.map(userObj => {
      return `User ${userObj.user}: Walked ${userObj.steps} steps and burned ${userObj.calories} calories.`;
    });
  }
}

console.log(`\n--- Q9: Fitness App Analytics ---`);
const sampleData = [
  { user: "A", steps: 8000, calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000, calories: 200 }
];

try {
  const analytics = new FitnessAnalytics(sampleData);

  console.log("1. Active Users (Steps > 7000):", analytics.getActiveUsers());
  console.log(`2. Average Calories Burned: ${analytics.getAverageCalories().toFixed(1)} kcal`);
  console.log("3. User Summaries:");
  analytics.getUserSummary().forEach(summary => console.log(`   - ${summary}`));

} catch (error) {
  console.error(`Analytics Error: ${error.message}`);
}