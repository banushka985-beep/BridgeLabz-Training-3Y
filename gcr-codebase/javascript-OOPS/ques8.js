class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}
MovieTicket.prototype.printTicket = function() {
  return `Ticket Details -> Movie: "${this.movieName}", Seat: ${this.seatNo}, Base Price: ₹${this.price}`;
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}
console.log(`\n--- Q8: Movie Ticket Booking System ---`);
const ticket1 = new OnlineTicket("Inception", "F12", 350, 30);
const ticket2 = new OnlineTicket("Interstellar", "B4", 400, 40);
console.log(ticket1.printTicket());
console.log(`Total Online Amount (incl. fee): ₹${ticket1.getTotalAmount()}`);

console.log(ticket2.printTicket());
console.log(`Total Online Amount (incl. fee): ₹${ticket2.getTotalAmount()}`);