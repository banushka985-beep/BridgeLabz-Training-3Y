// Load timetable for selected day
function loadTimetable(day) {

    fetch("http://localhost:3005/timetable?day=" + day)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Unable to fetch timetable");
            }

            return response.json();
        })
        .then(function (classes) {

            let output = "";

            // Show message if no classes are available
            if (classes.length === 0) {
                document.getElementById("message").innerText =
                    "No classes today.";

                document.getElementById("timetable").innerHTML = "";
                return;
            }

            document.getElementById("message").innerText = "";

            // Create table rows dynamically
            classes.forEach(function (item) {
                output += `
                    <tr>
                        <td>${item.subject}</td>
                        <td>${item.faculty}</td>
                        <td>${item.time}</td>
                    </tr>
                `;
            });

            document.getElementById("timetable").innerHTML = output;
        })
        .catch(function () {
            document.getElementById("message").innerText =
                "Unable to load timetable.";
        });
}

// Load timetable when dropdown changes
document.getElementById("day").addEventListener("change", function () {
    loadTimetable(this.value);
});

// Load Monday timetable initially
loadTimetable("Monday");