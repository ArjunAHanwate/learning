const user = [
  { name: "Arjun", age: 10, salary: 10000 },
  { name: "Ashok", age: 12, salary: 12000 },
];

console.log("User Name:", Object.values(user));

console.log(
  "Salary above 11k : ",
  user.filter((user) => user.salary > 11000)
);

const result = Object.entries(user);
console.log(result);

console.log(result.flat(Infinity));
