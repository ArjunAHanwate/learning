const arr = [1, 4, 2, 5, 6, 7, 8];
const sortedArr = arr.sort((a, b) => a - b);
console.log(sortedArr);
const n = 6;

let got = false;
let start = 0;
let end = sortedArr.length - 1;

while (!got) {
  let mid = (start + end) / 2;
  if (arr[mid] == n) {
    got = true;
    console.log("Element found at " + mid);
    break;
  }
  if (sortedArr[mid] > n) {
    end = mid - 1;
  } else if (sortedArr[mid] < n) {
    start = mid + 1;
  }
}
