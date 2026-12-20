function sumOfAllNo(n) {
  if (n == 0) {
    return 0;
  }

  return n + sumOfAllNo(n - 1);
}

console.log(sumOfAllNo(10));
