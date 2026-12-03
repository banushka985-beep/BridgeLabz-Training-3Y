$(document).ready(function () {

    // Store already registered emails
    let registeredEmails = [
        "test@gmail.com",
        "user@gmail.com"
    ];

    // Validate form when submitted
    $("#registerForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        // Reset previous error styles
        $("input").css("border", "1px solid gray");
        $("#message").text("");

        // Check name is not empty
        if (name === "") {
            $("#name").css("border", "2px solid red");
            valid = false;
        }

        // Check email format
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }
        // Check email uniqueness
        else if (registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            valid = false;
            $("#message").text("Email is already registered.");
        }

        // Check password length
        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;
        }

        // Show success message if all fields are valid
        if (valid) {
            registeredEmails.push(email.toLowerCase());

            $("#message").css("color", "green")
                .text("Registration successful!");

            $("#registerForm")[0].reset();
        } else if ($("#message").text() === "") {
            $("#message").css("color", "red")
                .text("Please enter valid details.");
        }
    });

});