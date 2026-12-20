function printNumber(start, n) {
  if (n == 0) {
    return;
  }
  console.log(start);
  return printNumber(start + 1, n - 1);
}

printNumber(1, 100);
