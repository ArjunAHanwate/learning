function reverseString(string, n, result = "") {
  if (n < 0) {
    console.log(result);
    return;
  }
  result += str.charAt(n);
  return reverseString(string, n - 1, result);
}
const str = "Arjun";

reverseString(str, str.length - 1);
