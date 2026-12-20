const user = {
  name: "Arjun",
};

user.name = "Rahul";

console.log(user.name); // Rahul

user = {
  name: "Amit",
}; // TypeError: Assignment to constant variable

console.log(user.name); // Never executes

// The const keyword prevents reassignment of a variable binding,
//  but it doesn't make an object immutable. Therefore, we can modify the object's properties,
//  but we cannot assign a completely new object to the same const variable.
