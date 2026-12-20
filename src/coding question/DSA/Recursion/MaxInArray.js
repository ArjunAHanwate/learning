function maxInArray(arr, max, index) {
  if (index == arr.length) {
    console.log("Max is " + max);
    return;
  }
  if (arr[index] > max) {
    return maxInArray(arr, arr[index], index + 1);
  } else {
    return maxInArray(arr, max, index + 1);
  }
}

const arr = [2, 4, 5, 7, 8, 1, 144];

maxInArray(arr, arr[0], 0);
