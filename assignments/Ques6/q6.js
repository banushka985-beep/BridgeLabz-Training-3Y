document.getElementById("registerForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();

    let message = document.getElementById("message");

    // First check whether email already exists
    axios.get("http://localhost:3006/users", {
        params: {
            email: email
        }
    })
    .then(function (response) {

        if (response.data.length > 0) {

            // Do not register duplicate email
            message.style.color = "red";
            message.innerText = "Email already registered.";

        } else {

            // Register new user using POST
            return axios.post("http://localhost:3006/users", {
                name: name,
                email: email
            })
            .then(function () {

                message.style.color = "green";
                message.innerText = "Registration successful!";

                document.getElementById("registerForm").reset();
            });
        }
    })
    .catch(function () {

        message.style.color = "red";
        message.innerText = "Registration failed. Please try again.";
    });

});