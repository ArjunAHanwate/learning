console.log("Start");
// 1. Synchronous code executes immediately.
// Output: Start

setTimeout(() => {
  console.log("Timeout");
}, 0);
// 2. Callback is registered with the browser's timer API.
// Even with 0 ms delay, its callback waits in the task queue.

Promise.resolve().then(() => {
  console.log("Promise");
});
// 3. The Promise is already resolved.
// Its .then() callback is queued as a microtask.

console.log("End");
// 4. Synchronous code executes immediately.
// Output: End

// 5. Synchronous code finishes.
// Microtask queue runs first: Promise
// 6. Then the timer callback runs: Timeout

//output

// Start
// End
// Promise
// Timeout

// def

// JavaScript executes synchronous code first. Once the current execution stack is empty, it processes queued microtasks, such as Promise callbacks, before moving on to a timer task such as setTimeout. Therefore, the output is Start, End, Promise, Timeout.
