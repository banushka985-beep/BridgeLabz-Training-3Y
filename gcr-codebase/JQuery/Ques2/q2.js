$(document).ready(function () {

    // Highlight product when clicked
    $(".product").click(function () {
        $(this).toggleClass("highlight");

        // Check product stock using data attribute
        if ($(this).attr("data-stock") === "no") {
            alert("Sorry! This product is out of stock.");
        }
    });

    // Show product details on hover
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // Toggle favorite class
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

    // Style products having discount attribute
    $("[data-discount]").css("background-color", "#e5ffe5");

});