// Case 1: Regular function vs. Arrow function

const user = {
  name: "Arjun",

  // Regular function gets 'this' from how it is called.
  // Here, user.regularFunction() means 'this' refers to user.
  regularFunction: function () {
    console.log(this.name); // Arjun
  },

  // Arrow function does not have its own 'this'.
  // It takes 'this' from its surrounding lexical scope,
  // not from the user object.
  arrowFunction: () => {
    console.log(this.name); // undefined in a typical browser's global scope
  },
};

user.regularFunction(); // "Arjun"
user.arrowFunction(); // undefined

// Case 2: Arrow function inside a regular function

const user = {
  name: "Arjun",

  // Regular function is called using user.greet(),
  // so 'this' refers to the user object.
  greet: function () {
    // Arrow function inherits 'this' from its surrounding scope,
    // which is the greet() function.
    // Therefore, 'this' still refers to the user object.
    const sayHello = () => {
      console.log(this.name); // Arjun
    };

    sayHello();
  },
};

user.greet(); // "Arjun"
