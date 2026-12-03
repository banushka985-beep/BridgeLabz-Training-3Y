$(document).ready(function () {

    // Display greeting according to current time
    let hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 17) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    $("#greeting").text(message + " Welcome to our website!");

    // Change greeting to motivational quote
    $("#changeGreeting").click(function () {
        $("#greeting").text("Believe in yourself. You can achieve anything!");
    });

    // Toggle welcome message visibility
    $("#toggleWelcome").click(function () {
        $("#welcome").toggle();
    });

    // Show alert when greeting is clicked
    $("#greeting").click(function () {
        alert("Thank you for visiting our website!");
    });

});