const origin = {
  name: "Arjun",
  age: 24,
  address: {
    city: "Himayatnagar",
  },
};

// Shallow copy: creates a new outer object
const shallowCopy = { ...origin };

shallowCopy.name = "Prathamesh"; // Changes only the copied name
shallowCopy.address.city = "Mumbai"; // Changes the shared nested object

console.log(shallowCopy);

console.log(origin.name); // Arjun — original name remains unchanged
console.log(origin.address.city); // Mumbai — nested object is shared

// Deep copy: creates an independent copy of nested objects
const deepCopy = structuredClone(origin);

deepCopy.name = "Kartik";
deepCopy.address.city = "Aurangabad";

console.log(origin.name); // Arjun — original name remains unchanged
console.log(origin.address.city); // Mumbai — original address remains unchanged
console.log(deepCopy.address.city); // Aurangabad — only the deep copy changes
