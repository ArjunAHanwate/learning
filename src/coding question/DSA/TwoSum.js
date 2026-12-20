const arr = [1, 2, 4, 6, 8];
let target = 10;
let got = false;
let left = 0;
let right = arr.length - 1;

while (left != right) {
  let sum = arr[left] + arr[right];
  console.log(sum);

  if (target == sum) {
    got = true;
    console.log(`The sum of ${arr[left]} and ${arr[right]} is equal to the ${target}`);
    break;
  } else if (target > sum) {
    left++;
  } else if (target < sum) {
    right--;
  }
}
