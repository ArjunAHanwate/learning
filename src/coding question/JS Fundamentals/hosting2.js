// Predict the output

sayHello(); // Function declarations are hoisted with their definition,
// so we can call this function before it is declared.

// Function declaration
function sayHello() {
  console.log("Hello"); // Output: Hello
}

// A var variable is hoisted and initialized with undefined.
// The function assigned to sayBye is not available yet.
sayBye(); // TypeError: sayBye is not a function

var sayBye = function () {
  console.log("Bye");
};
