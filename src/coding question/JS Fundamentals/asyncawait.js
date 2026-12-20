async function demo() {
  console.log("2");
  // Executes immediately when demo() is called.

  await Promise.resolve().then(() => {
    // .then() schedules this callback as a microtask.
    console.log("3");
    // Prints 3 when the Promise callback executes.
  });

  // await pauses demo() until the awaited Promise is fulfilled.
  // This line executes after the Promise callback finishes.
  console.log("4");
}

// Synchronous execution starts here.
console.log("1"); // Prints 1

demo();
// Calls demo(): prints 2, then pauses at await.
// The remaining code inside demo() will resume later.

console.log("5");
// Prints 5 because demo() is paused at await.

// After synchronous code finishes:
// 1. The .then() callback prints 3.
// 2. demo() resumes and prints 4.

//output
//12534
