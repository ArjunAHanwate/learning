/* =========================================
   1. CONVERT ARRAY TO STRING
========================================= */

const arr = [1, 2, 3, 4, 5];

// toString() -> Converts array into comma-separated string
const stringFromArr1 = arr.toString();

console.log(stringFromArr1); // "1,2,3,4,5"

// join("") -> Converts array into string without separator
const stringFromArr2 = arr.join("");

console.log(stringFromArr2); // "12345"

// join("-") -> Converts array using custom separator
const stringFromArr3 = arr.join("-");

console.log(stringFromArr3); // "1-2-3-4-5"

/* =========================================
   2. REVERSE A STRING STEP BY STEP
========================================= */

const string = "123321";

// Step 1: split("") -> Convert string into an array of characters
const char = string.split("");

console.log(char); // ["1", "2", "3", "3", "2", "1"]

// Step 2: reverse() -> Reverse the array elements
const reversedChar = string.split("").reverse();

console.log(reversedChar); // ["1", "2", "3", "3", "2", "1"]

// Step 3: join("") -> Convert reversed array back into a string
const reversedString = string.split("").reverse().join("");

console.log(reversedString); // "123321"

/* =========================================
   3. PALINDROME CHECK
========================================= */

// A palindrome reads the same forward and backward.
// Compare original string with reversed string.

const isPalindrome = string === reversedString;

console.log("Is Palindrome:", isPalindrome); // true

// Example: "madam" -> true
// Example: "hello" -> false

/* =========================================
   4. COUNT VOWELS IN A STRING
========================================= */

const str = "programming";

// match() -> Finds all characters matching the given pattern
// [aeiou] -> Matches vowels (a, e, i, o, u)
// g -> Finds all occurrences, not just the first
// i -> Case-insensitive matching
// ?.length -> Gets the number of matched vowels
// || 0 -> Returns 0 if no vowels are found

const count = str.match(/[aeiou]/gi)?.length || 0;

console.log("Vowel Count:", count); // 3

/* =========================================
   5. FIND DUPLICATE CHARACTERS IN STRING
========================================= */

const duplicateStr = "programming";

// [...duplicateStr] -> Convert string into an array
// filter() -> Keep only matching characters
// indexOf(char) -> Returns the FIRST occurrence index
// index !== indexOf(char) -> Current occurrence is not the first
// Note: This can return the same duplicate more than once.

const duplicates = [...duplicateStr].filter((char, index) => duplicateStr.indexOf(char) !== index);

console.log("Duplicates:", duplicates); // ["r", "m", "g"]

// Remove repeated duplicate characters using Set
const uniqueDuplicates = [...new Set(duplicates)];

console.log("Unique Duplicates:", uniqueDuplicates); // ["r", "m", "g"]

/* =========================================
   6. COUNT EACH CHARACTER IN STRING
========================================= */

const result = {};

// for...of -> Loop through each character in the string
for (let char of duplicateStr) {
  // result[char] -> Get the existing character count
  // || 0 -> If character doesn't exist, start with 0
  // + 1 -> Increase character count by 1

  result[char] = (result[char] || 0) + 1;
}

console.log("Character Count:", result);

// Output:
// {
//   p: 1,
//   r: 2,
//   o: 1,
//   g: 2,
//   a: 1,
//   m: 2,
//   i: 1,
//   n: 1
// }

/* =========================================
   7. QUICK REVISION
========================================= */

// toString()       -> Array to comma-separated string
// join("")         -> Array to string
// split("")        -> String to array
// reverse()        -> Reverse array
// join("")         -> Array back to string
// match()          -> Find matching characters
// filter()         -> Filter matching elements
// indexOf()        -> Find first occurrence
// Set              -> Remove duplicate values
// for...of         -> Loop through characters
// result[char]     -> Access character count
// || 0             -> Default value if undefined
