const user1 = { name: "Arjun" };
const user2 = { name: "Rahul" };

function greet(city) {
  console.log(`Hi Im ${this.name} and I leave in ${city}`);
}

// call() executes the function immediately.
// user1 becomes 'this', and "Himayatnagar" is passed as city.
greet.call(user1, "Himayatnagar");
// Output: Hi Im Arjun and I leave in Himayatnagar

// apply() also executes the function immediately.
// user2 becomes 'this', and arguments are passed as an array.
greet.apply(user2, ["Pune"]);
// Output: Hi Im Rahul and I leave in Pune

// bind() does not execute the function immediately.
// It returns a new function with 'this' set to user1
// and "Nanded" saved as the city argument.
const res = greet.bind(user1, "Nanded");

// Execute the returned function.
res();
// Output: Hi Im Arjun and I leave in Nanded

// Definiation

// call() and apply() invoke a function immediately with a specified this value.
// The difference is that call() accepts arguments individually, whereas apply() accepts them as an array.
// bind() returns a new function with this bound to the specified
//  object, allowing us to invoke it later.
