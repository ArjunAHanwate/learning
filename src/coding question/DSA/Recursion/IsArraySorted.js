function isArraySorted(arr, first, second) {
  if (second == arr.length - 1) {
    console.log("Array is Sorted ");
    return;
  }
  if (arr[first] < arr[second]) {
    return isArraySorted(arr, first + 1, second + 1);
  } else {
    console.log("Array is not sorted");
    return;
  }
}

const arr = [1, 2, 3, 4, 5];

isArraySorted(arr, 0, 1);
