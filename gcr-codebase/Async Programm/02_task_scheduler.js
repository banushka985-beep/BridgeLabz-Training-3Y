console.log("Start");
setTimeout(() => {
    console.log("Timeout callback - Macrotask");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback - Microtask");
});

console.log("Synchronous task");

console.log("End");

