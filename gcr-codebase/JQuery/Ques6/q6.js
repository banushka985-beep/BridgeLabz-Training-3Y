$(document).ready(function () {

    // Attach subscribe and unsubscribe events using on()
    $("#topics").on("click", ".subscribe", function () {
        let topic = $(this).siblings("span").text();

        $(this).text("Subscribed").prop("disabled", true);
        $(this).siblings(".unsubscribe").prop("disabled", false);

        $("#message").text("Successfully subscribed to " + topic);
    });

    $("#topics").on("click", ".unsubscribe", function () {
        let topic = $(this).siblings("span").text();

        $(this).siblings(".subscribe")
            .text("Subscribe").prop("disabled", false);

        $(this).prop("disabled", true);

        $("#message").text("Unsubscribed from " + topic);
    });

    // Dynamically add new subscription topic
    $("#addTopic").click(function () {
        let topic = $("#newTopic").val().trim();

        if (topic === "") {
            alert("Please enter a topic!");
            return;
        }

        let newItem = `
            <div class="topic">
                <span>${$("<div>").text(topic).html()}</span>
                <button class="subscribe">Subscribe</button>
                <button class="unsubscribe" disabled>Unsubscribe</button>
                <button class="remove">Remove</button>
            </div>
        `;

        $("#topics").append(newItem);
        $("#message").text("New topic added successfully!");
        $("#newTopic").val("");
    });

    // Remove a topic and detach its direct click handlers with off()
    $("#topics").on("click", ".remove", function () {
        let topicBox = $(this).closest(".topic");
        let topic = topicBox.find("span").text();

        topicBox.find(".subscribe, .unsubscribe, .remove").off("click");
        topicBox.remove();

        $("#message").text(topic + " topic removed successfully!");
    });

    // Disable unsubscribe initially
    $(".unsubscribe").prop("disabled", true);

});