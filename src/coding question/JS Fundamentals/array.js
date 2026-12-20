/* =====================================================
   1. CREATE AN ARRAY
===================================================== */

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log("Original Array:", arr);

/* =====================================================
   2. ADD AND REMOVE ELEMENTS
===================================================== */

// push()    -> Adds element at the END
arr.push(10);

// pop()     -> Removes element from the END
arr.pop();

// unshift() -> Adds element at the BEGINNING
arr.unshift(0);

// shift()   -> Removes element from the BEGINNING
arr.shift();

console.log("Updated Array:", arr);

/* =====================================================
   3. forEach() - LOOP THROUGH ARRAY
===================================================== */

// Executes callback for each element
// Does not return a new array (returns undefined)
// Does not modify original array automatically

arr.forEach((num) => {
  console.log(num * 2);
});

console.log("Original Array:", arr);

/* =====================================================
   4. find() - FIND FIRST MATCHING ELEMENT
===================================================== */

// Returns the FIRST element that satisfies the condition
// Returns undefined if no element matches

const foundNumber = arr.find((num) => num % 2 === 0);

console.log("First Even Number:", foundNumber); // 2

// Find first number greater than 5
const greaterNumber = arr.find((num) => num > 5);

console.log("Number Greater Than 5:", greaterNumber); // 6

/* =====================================================
   5. map() - TRANSFORM ARRAY ELEMENTS
===================================================== */

// Executes callback for every element
// Returns a NEW array with transformed values
// Original array remains unchanged

const mappedResult = arr.map((num) => num * 2);

console.log("Mapped Array:", mappedResult);
console.log("Original Array:", arr);

/* =====================================================
   6. filter() - FILTER ELEMENTS BASED ON CONDITION
===================================================== */

// Returns ALL elements that satisfy the condition
// Returns a NEW array
// Original array remains unchanged

// Find numbers greater than 5
const greaterThanFive = arr.filter((num) => num > 5);

console.log("Greater Than 5:", greaterThanFive);

// Extract odd numbers
const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const odd = numbersArray.filter((num) => num % 2 !== 0);

console.log("Odd Numbers:", odd); // [1, 3, 5, 7, 9]

// Extract even numbers
const even = numbersArray.filter((num) => num % 2 === 0);

console.log("Even Numbers:", even); // [2, 4, 6, 8, 10]

/* =====================================================
   7. reduce() - COMBINE ARRAY INTO SINGLE VALUE
===================================================== */

// reduce() -> Combines all elements into one value
// sum      -> Accumulator (stores previous result)
// num      -> Current array element
// 0        -> Initial value of accumulator

const sum = arr.reduce((sum, num) => {
  return sum + num;
}, 0);

console.log("Sum of Array:", sum); // 45

/* =====================================================
   8. REVERSE AN ARRAY
===================================================== */

// reverse() -> Reverses the original array
// [...arr]  -> Creates a copy to protect original array

const reversed = [...arr].reverse();

console.log("Reversed Array:", reversed);

/* =====================================================
   9. FIND AN OBJECT IN AN ARRAY
===================================================== */

// find() can also search objects based on their properties

const users = [
  { name: "Arjun", age: 10 },
  { name: "Ashok", age: 12 },
];

// Find user whose name is Arjun
const resultedUser = users.find((user) => user.name === "Arjun");

console.log("Found User:", resultedUser);

// Output: { name: "Arjun", age: 10 }

/* =====================================================
   10. EXTRACT NUMBERS AND STRINGS FROM ARRAY
===================================================== */

// typeof -> Checks the data type of each element
// filter() -> Keeps elements matching the condition

const combinedArr = [1, "Arjun", 2, "Ashok", 3, 4, "John", 5, 6, "Doe", 7, 8, "Jane", 9];

// Extract only numbers
const numbers = combinedArr.filter((item) => typeof item === "number");

// Extract only strings
const strings = combinedArr.filter((item) => typeof item === "string");

console.log("Numbers:", numbers);
console.log("Strings:", strings);

/* =====================================================
   11. FIND LARGEST AND SMALLEST NUMBER
===================================================== */

// Math.max() -> Returns the largest number
// Spread (...) -> Passes array elements as individual arguments

const largest = Math.max(...arr);

console.log("Largest Number:", largest); // 9

// Math.min() -> Returns the smallest number

const smallest = Math.min(...arr);

console.log("Smallest Number:", smallest); // 1

/* =====================================================
   12. SORT ARRAY IN ASCENDING AND DESCENDING ORDER
===================================================== */

// sort((a, b) => a - b)
// Ascending order: Smallest to Largest

const ascending = [...arr].sort((a, b) => a - b);

console.log("Ascending:", ascending);

// sort((a, b) => b - a)
// Descending order: Largest to Smallest

const descending = [...arr].sort((a, b) => b - a);

console.log("Descending:", descending);

// [...arr] creates a copy because sort() modifies original array.

/* =====================================================
   13. FIND SECOND LARGEST NUMBER - USING SORT()
===================================================== */

// Sort in descending order
// [0] -> Largest number
// [1] -> Second element
// Note: Duplicates are NOT removed

const secondLargest = [...arr].sort((a, b) => b - a)[1];

console.log("Second Largest:", secondLargest); // 8

/* =====================================================
   14. FIND SECOND LARGEST UNIQUE NUMBER - USING SET
===================================================== */

// Set automatically removes duplicate values
// Spread (...) converts Set back into an array
// sort() arranges unique numbers in descending order
// [1] returns the second-largest unique number

const duplicateArr = [10, 5, 20, 20, 8, 15];

const uniqueArray = [...new Set(duplicateArr)];

uniqueArray.sort((a, b) => b - a);

console.log("Unique Array:", uniqueArray); // [20, 15, 10, 8, 5]

console.log("Second Largest:", uniqueArray[1]); // 15

/* =====================================================
   15. FIND SECOND LARGEST WITHOUT SORTING
===================================================== */

// largest        -> Stores the largest number
// secondLargest  -> Stores the second-largest unique number
// -Infinity      -> Initial value smaller than any number
// Set            -> Prevents duplicate numbers

const arrForSecondLargest = [10, 5, 20, 20, 8, 15];

let largestNum = -Infinity;
let secondLargestNum = -Infinity;

for (const num of new Set(arrForSecondLargest)) {
  // If current number is greater than largest
  if (num > largestNum) {
    // Previous largest becomes second largest
    secondLargestNum = largestNum;

    // Update largest number
    largestNum = num;
  } else if (num > secondLargestNum) {
    // Update second largest if current number
    // is smaller than largest but greater than second largest
    secondLargestNum = num;
  }
}

console.log("Largest:", largestNum); // 20
console.log("Second Largest:", secondLargestNum); // 15

// Check whether a second unique number exists
if (secondLargestNum === -Infinity) {
  console.log("Second largest number does not exist");
}

/* =====================================================
   16. MERGE TWO ARRAYS
===================================================== */

// Spread operator (...) expands array elements
// Combines both arrays into a NEW array

const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];

console.log("Merged Array:", mergedArray);

// Output: [1, 2, 3, 4, 5, 6, 4, 5, 6]

/* =====================================================
   17. FIND COMMON ELEMENTS BETWEEN TWO ARRAYS
===================================================== */

// filter() -> Checks every element in arr1
// includes() -> Checks whether arr2 contains that element
// Returns elements present in both arrays

const common = arr1.filter((num) => arr2.includes(num));

console.log("Common Elements:", common); // [4, 5, 6]

/* =====================================================
   18. FLATTEN NESTED ARRAYS
===================================================== */

// flat() -> Converts nested arrays into a single-level array
// Infinity -> Flattens all nesting levels

const arrFlat = [1, 2, [3, 4], [5, 6, [7, 8]]];

const flattenedArray = arrFlat.flat(Infinity);

console.log("Flattened Array:", flattenedArray);

// Output: [1, 2, 3, 4, 5, 6, 7, 8]

/* =====================================================
   19. FIND MISSING NUMBER IN AN ARRAY
===================================================== */

// Formula to calculate sum of numbers from 1 to n:
// n * (n + 1) / 2

// expected -> Sum of all numbers from 1 to n
// actual   -> Sum of existing array elements
// Difference between expected and actual = Missing number

const arrMissing = [1, 2, 3, 5, 6];

const n = 6;

// Calculate expected sum using mathematical formula
const expected = (n * (n + 1)) / 2;

// Calculate actual sum using reduce()
const actual = arrMissing.reduce((sum, num) => sum + num, 0);

// Find missing number
const missingNumber = expected - actual;

console.log("Missing Number:", missingNumber); // 4

/* =====================================================
   20. REMOVE FALSY VALUES FROM AN ARRAY
===================================================== */

// filter(Boolean) -> Removes all falsy values from array

// Falsy values in JavaScript:
// false, 0, -0, "", null, undefined, NaN

const arrFalsy = [0, 1, false, 2, "", 3, null, undefined, "Hello"];

const result = arrFalsy.filter(Boolean);

console.log("Filtered Array:", result);

// Output: [1, 2, 3, "Hello"]

// Equivalent logic using filter()
const result2 = arrFalsy.filter((item) => Boolean(item));

console.log("Filtered Array:", result2);

// Boolean(item) returns:
// true  -> Keep the element
// false -> Remove the element

/* =====================================================
   20. QUICK REVISION - ARRAY METHODS
===================================================== */

// push()       -> Add element at the end
// pop()        -> Remove element from the end
// unshift()    -> Add element at the beginning
// shift()      -> Remove element from the beginning

// forEach()    -> Loop through each element
// find()       -> Find first matching element
// map()        -> Transform every element
// filter()     -> Get all matching elements
// reduce()     -> Combine elements into one value

// reverse()    -> Reverse array
// sort()       -> Sort array
// Set          -> Remove duplicate values
// includes()   -> Check if element exists
// flat()       -> Flatten nested arrays

// Math.max()   -> Find largest number
// Math.min()   -> Find smallest number

// [...arr]     -> Create a shallow copy of array
// [...arr1, ...arr2] -> Merge arrays
// Missing number -> Expected Sum - Actual Sum
// filter(Boolean) -> Remove falsy values
