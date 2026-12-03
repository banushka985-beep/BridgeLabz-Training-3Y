$(document).ready(function () {

    // Click manager to highlight direct reports
    $(".employee").click(function () {
        let managerName = $(this).text().split(" - ")[0];

        $(".employee").removeClass("highlight");

        if ($(this).attr("data-manager") === "none") {
            $(".employee[data-manager='" + managerName + "']")
                .addClass("highlight");
        }
    });

    // Show contact information using next()
    $(".employee").hover(
        function () {
            $(this).next(".contact").show();
        },
        function () {
            $(this).next(".contact").hide();
        }
    );

    // Change background of all members in a department using children()
    $(".departmentName").click(function () {
        $(this).parent().children(".team")
            .children(".employee")
            .css("background-color", "lightblue");
    });

    // Select a random employee and highlight siblings
    $("#randomEmployee").click(function () {
        let employees = $(".employee");
        let randomIndex = Math.floor(Math.random() * employees.length);
        let selected = employees.eq(randomIndex);

        $(".employee").removeClass("highlight");

        selected.parent().children(".employee")
            .not(selected).addClass("highlight");
    });

    // Collapse and expand teams using parent() and find()
    $("#collapse").click(function () {
        $(".department").parent().find(".team").slideUp();
    });

    $("#expand").click(function () {
        $(".department").parent().find(".team").slideDown();
    });

});