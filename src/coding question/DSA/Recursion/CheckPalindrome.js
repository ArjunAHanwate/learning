function checkPalindrome(string, start, end) {
  if (start >= end) {
    console.log("Its a palindrome");
    return;
  }
  // let mid = Math.floor(string.length/2)

  if (str.charAt(start) == str.charAt(end)) {
    return checkPalindrome(string, start + 1, end - 1);
  } else {
    console.log("It's not a palindrome");
    return;
  }
}
//for string
// const str = "abcdba";

//and for number
const number = 123321;
const str = String(number);
console.log(str);

checkPalindrome(str, 0, str.length - 1);
