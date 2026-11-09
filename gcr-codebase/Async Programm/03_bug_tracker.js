function getBugs() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let apiFailed = Math.random() < 0.3;

            if (apiFailed) {
                reject("API request failed!");
            } else {
                resolve([
                    "UI glitch",
                    "API timeout",
                    "Login failure"
                ]);
            }

        }, 1000);
    });
}

getBugs()
    .then((bugs) => {

        console.log("Bug List:");

        console.table(bugs.map((bug, index) => {
            return {
                "Bug Number": index + 1,
                "Bug Description": bug
            };
        }));

    })
    .catch((error) => {
        console.log("Error:", error);
    });