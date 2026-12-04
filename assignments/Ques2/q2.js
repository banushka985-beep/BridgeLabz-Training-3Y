// Fetch employees using XMLHttpRequest
function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            let employees = JSON.parse(xhr.responseText);
            let output = "";

            employees.forEach(function (employee) {
                output += `
                    <article class="employee">
                        <h3>${employee.name}</h3>

                        <p class="${employee.status}">
                            Status: ${employee.status}
                        </p>

                        <button onclick="toggleStatus('${employee.id}', '${employee.status}')">
                            Change Status
                        </button>
                    </article>
                `;
            });

            document.getElementById("employees").innerHTML = output;
        }
    };

    xhr.onerror = function () {
        document.getElementById("message").innerText =
            "Unable to load employees.";
    };

    xhr.send();
}

// Change employee status using PATCH
function toggleStatus(id, oldStatus) {

    let newStatus = oldStatus === "active" ? "inactive" : "active";

    // Immediately update UI
    let employeeBox = event.target.closest(".employee");
    let statusText = employeeBox.querySelector("p");

    statusText.innerText = "Status: " + newStatus;
    statusText.className = newStatus;

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", "http://localhost:3002/employees/" + id, true);

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {
            document.getElementById("message").innerText =
                "Employee status updated successfully!";
        } else {
            // Revert UI if request fails
            statusText.innerText = "Status: " + oldStatus;
            statusText.className = oldStatus;

            document.getElementById("message").innerText =
                "Error updating employee status!";
        }
    };

    xhr.onerror = function () {

        statusText.innerText = "Status: " + oldStatus;
        statusText.className = oldStatus;

        document.getElementById("message").innerText =
            "Network error! Status reverted.";
    };

    xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();