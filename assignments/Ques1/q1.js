$(document).ready(function () {

    let timer;

    // Search products whenever user types
    $("#search").keyup(function () {

        clearTimeout(timer);

        let value = $(this).val().trim();

        if (value === "") {
            $("#results").html("");
            $("#loading").hide();
            return;
        }

        // Small delay to avoid unnecessary API requests
        timer = setTimeout(function () {

            $("#loading").show();
            $("#results").html("");

            // GET request with search query
            $.ajax({
                url: "http://localhost:3001/products",
                method: "GET",
                data: { q: value },

                success: function (products) {

                    $("#loading").hide();

                    if (products.length === 0) {
                        $("#results").html("<p>No products found</p>");
                        return;
                    }

                    // Display product image, name and price
                    products.forEach(function (product) {
                        $("#results").append(`
                            <article class="product">
                                <img src="${product.image}" alt="${product.name}">
                                <h3>${product.name}</h3>
                                <p>Price: ₹${product.price}</p>
                            </article>
                        `);
                    });
                },

                error: function () {
                    $("#loading").hide();
                    $("#results").html("<p>Unable to load products.</p>");
                }
            });

        }, 300);
    });

});