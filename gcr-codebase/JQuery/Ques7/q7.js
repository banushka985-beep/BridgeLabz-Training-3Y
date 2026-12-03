$(document).ready(function () {

    // Filter courses whenever the user types
    $("#search").keyup(function () {
        let searchText = $(this).val().toLowerCase();
        let matched = 0;

        $(".course").each(function () {
            let courseName = $(this).text().toLowerCase();

            if (courseName.includes(searchText)) {
                $(this).show();

                // Highlight matching courses using css()
                $(this).css("background-color", "yellow");
                matched++;
            } else {
                $(this).hide();
                $(this).css("background-color", "");
            }
        });

        // Display matched course count
        $("#count").text("Matched Courses: " + matched);
    });

    // Clear search and show all courses
    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show();
        $(".course").css("background-color", "");
        $("#count").text("Total Courses: " + $(".course").length);
    });

});