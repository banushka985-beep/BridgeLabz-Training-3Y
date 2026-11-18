class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleDetails) {
    super(name, rating);
    this.vehicleDetails = vehicleDetails;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (this.distance === undefined || this.distance === null || typeof this.distance !== 'number') {
      throw new Error("Trip distance is missing or invalid.");
    }
    if (this.distance < 0) {
      throw new Error("Trip distance cannot be negative.");
    }

    const baseFare = 40;
    const ratePerKm = 15;
    return baseFare + (this.distance * ratePerKm);
  }
}

console.log(`\n--- Q5: Ride-Sharing Application ---`);
const validTrip = new Trip("Station", "Airport", 12);
const invalidTrip = new Trip("Home", "Office", -5);

try {
  console.log(`Valid Trip Fare (12 km): ₹${validTrip.calculateFare()}`);
} catch (error) {
  console.error(`Fare Error: ${error.message}`);
}

try {
  console.log(`Invalid Trip Fare (-5 km): ₹${invalidTrip.calculateFare()}`);
} catch (error) {
  console.error(`Fare Error Captured: ${error.message}`);
}