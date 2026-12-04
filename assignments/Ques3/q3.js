$(document).ready(function () {

    // Load tasks from JSON Server
    function loadTasks() {

        let selected = $("#filter").val();
        let query = {};

        // Set query parameters according to dropdown
        if (selected === "low" || selected === "medium" || selected === "high") {
            query.priority = selected;
        } else if (selected === "completed") {
            query.completed = true;
        }

        $.ajax({
            url: "http://localhost:3003/tasks",
            method: "GET",
            data: query,

            success: function (tasks) {

                $("#taskList").html("");

                if (tasks.length === 0) {
                    $("#message").text("No tasks found.");
                    return;
                }

                $("#message").text("");

                tasks.forEach(function (task) {
                    $("#taskList").append(`
                        <article class="task">
                            <h3>${task.title}</h3>
                            <p>Priority: ${task.priority}</p>

                            <label>
                                <input type="checkbox"
                                    class="completeTask"
                                    data-id="${task.id}"
                                    ${task.completed ? "checked" : ""}>
                                Completed
                            </label>
                        </article>
                    `);
                });
            },

            error: function () {
                $("#message").text("Unable to load tasks.");
            }
        });
    }

    // Reload list when dropdown changes
    $("#filter").change(function () {
        loadTasks();
    });

    // Update completed status using PATCH
    $("#taskList").on("change", ".completeTask", function () {

        let id = $(this).attr("data-id");
        let completed = $(this).prop("checked");

        $.ajax({
            url: "http://localhost:3003/tasks/" + id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({
                completed: completed
            }),

            success: function () {
                $("#message").text("Task status updated successfully!");
            },

            error: function () {
                // Restore previous checkbox state if request fails
                $(this).prop("checked", !completed);
                $("#message").text("Unable to update task.");
            }
        });
    });

    loadTasks();

});