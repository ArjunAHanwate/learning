function fibonacci(n, a, b) {
  if (n == 0) {
    return 0;
  }
  console.log(a);

  return fibonacci(n - 1, b, a + b);
}

let n = 10;

fibonacci(n, 0, 1);

//wihtout recursion
// let a = 0;
// let b = 1;

// const result = [];

// for (let i = 0; i < 10; i++) {
//     result.push(a);

//     [a, b] = [b, a + b];
// }

// console.log(result);
