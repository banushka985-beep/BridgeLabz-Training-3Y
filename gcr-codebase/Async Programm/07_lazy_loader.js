function loadProfile() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Math.random() > 0.3) {
                resolve("Profile Loaded");
            } else {
                reject("Profile Failed");
            }

        }, 2000);
    });
}
function loadPosts() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Math.random() > 0.3) {
                resolve("Posts Loaded");
            } else {
                reject("Posts Failed");
            }

        }, 1500);
    });
}
function loadMessages() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Math.random() > 0.3) {
                resolve("Messages Loaded");
            } else {
                reject("Messages Failed");
            }

        }, 1000);
    });
}

// Start timer
const startTime = Date.now();
Promise.allSettled([
    loadProfile(),
    loadPosts(),
    loadMessages()
])
.then((results) => {

    console.log("Dashboard Loading Results:");

    results.forEach((result, index) => {

        if (result.status === "fulfilled") {
            console.log("Success:", result.value);
        } else {
            console.log("Failed:", result.reason);
        }

    });
    const endTime = Date.now();

    console.log(
        "Total Time:",
        (endTime - startTime) / 1000,
        "seconds"
    );

});