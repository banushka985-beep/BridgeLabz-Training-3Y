// Save first jQuery version and release the $ variable
var jq1 = jQuery.noConflict();

// Save second jQuery version and restore previous global jQuery
var jq2 = jQuery.noConflict(true);

// Version 1: Carousel rotation and active widget highlighting
jq1(document).ready(function () {

    let current = 0;
    let widgets = jq1(".widget");

    // Highlight active widget
    function changeWidget() {
        widgets.removeClass("active");
        widgets.eq(current).addClass("active");

        current = (current + 1) % widgets.length;
    }

    changeWidget();

    // Rotate widgets every 3 seconds
    setInterval(changeWidget, 3000);

});

// Version 2: Modal popup and tooltips
jq2(document).ready(function () {

    // Show notification modal
    jq2("#showModal").click(function () {
        jq2("#modal").fadeIn();
    });

    // Close notification modal
    jq2("#closeModal").click(function () {
        jq2("#modal").fadeOut();
    });

    // Attach tooltip behavior on hover
    jq2(".tooltip").hover(
        function () {
            jq2(this).css("background-color", "lightyellow");
        },
        function () {
            jq2(this).css("background-color", "");
        }
    );

});