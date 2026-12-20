// Predict the output of this code

function outer() {
  let count = 10;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 11
counter(); // 12
counter(); // 13

// Here's what happens:
// 1. outer() executes and creates the variable count, initialized to 10.
// 2. outer() returns the inner function, which is assigned to counter.
// 3. Even after outer() finishes execution, inner retains access to the count variable through its lexical environment.
// 4. Each call to counter() increments that same variable. It isn't recreated each time.

// ans : We can have access to the inner function or scope even when the outer or main scope finishes execution.
