function binarySearch(arr, target, start, end) {
  if (start > end) {
    return -1;
  }

  let mid = Math.floor((start + end) / 2);
  if (arr[mid] === target) {
    return mid;
  } else if (arr[mid] < target) {
    return binarySearch(arr, target, mid + 1, end);
  }
  return binarySearch(arr, target, start, mid - 1);
}

const arr = [1, 3, 5, 8, 10, 11, 13];

const result = binarySearch(arr, 29, 0, arr.length - 1);
console.log(result);
if (result == -1) {
  console.log("We have not got the number, sorry");
} else {
  console.log("Hurray we got number at index", result);
}
