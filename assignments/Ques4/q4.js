// Fetch all three APIs simultaneously
Promise.all([
    fetch("http://localhost:3004/users"),
    fetch("http://localhost:3004/orders"),
    fetch("http://localhost:3004/products")
])
.then(function (responses) {

    // Check whether all API responses are successful
    responses.forEach(function (response) {
        if (!response.ok) {
            throw new Error("API request failed");
        }
    });

    // Convert all responses into JSON
    return Promise.all(
        responses.map(function (response) {
            return response.json();
        })
    );
})
.then(function (data) {

    let users = data[0];
    let orders = data[1];
    let products = data[2];

    // Display total records
    document.getElementById("users").innerText = users.length;
    document.getElementById("orders").innerText = orders.length;
    document.getElementById("products").innerText = products.length;

    // Remove skeleton styling
    document.querySelectorAll(".card p").forEach(function (item) {
        item.classList.remove("skeleton");
    });

})
.catch(function () {

    // Display warning if any API fails
    document.getElementById("warning").innerText =
        "Some data could not be loaded.";

    document.getElementById("users").innerText = "Unavailable";
    document.getElementById("orders").innerText = "Unavailable";
    document.getElementById("products").innerText = "Unavailable";

    document.querySelectorAll(".card p").forEach(function (item) {
        item.classList.remove("skeleton");
    });
});