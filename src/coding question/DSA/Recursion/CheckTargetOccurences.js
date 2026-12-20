function checkOccurence(arr, target, occurence, index) {
  if (index == arr.length) {
    console.log(`The number ${target} occured in array ${occurence} times.`);
    return;
  }
  if (arr[index] == target) {
    return checkOccurence(arr, target, occurence + 1, index + 1);
  } else {
    return checkOccurence(arr, target, occurence, index + 1);
  }
}

const arr = [1, 2, 1, 3, 1, 1, 3, 4, 5, 1];
let target = 3;
checkOccurence(arr, target, 0, 0);
