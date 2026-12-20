function sum(arr, index) {
  if (index == arr.length) {
    return 0;
  }
  return arr[index] + sum(arr, index + 1);
}

const arr = [1, 2, 3, 4, 5];
console.log(sum(arr, 0));
