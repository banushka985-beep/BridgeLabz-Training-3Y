function getRandomDelay() {
    return Math.floor(Math.random() * 1000) + 1000;
}
function deliveryStep(stepName, successMessage) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (Math.random() > 0.2) {

                console.log(successMessage);
                resolve(stepName + " successful");

            } else {

                reject(stepName + " failed");

            }

        }, getRandomDelay());

    });

}
async function runPipeline() {

    try {
        console.log("Start Pipeline");
        await deliveryStep(
            "Take Order",
            "Step 1: Order taken"
        );
        await deliveryStep(
            "Prepare",
            "Step 2: Food prepared"
        );
        await deliveryStep(
            "Pack",
            "Step 3: Package ready"
        );
        await deliveryStep(
            "Dispatch",
            "Step 4: Out for delivery"
        );
        await deliveryStep(
            "Deliver",
            "Delivery completed!"
        );

    } catch (error) {
        console.log("Pipeline failed!");
        console.log("Error:", error);
    }
}
runPipeline();