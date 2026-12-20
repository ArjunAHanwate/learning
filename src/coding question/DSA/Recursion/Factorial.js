function factorial(n) {
  if (n == 0) {
    return 1;
  }

  return n * factorial(n - 1);
}

console.log(factorial(5));

//logic

// factorial(5) → 5 × factorial(4) to get 4! we go down for 4!
// factorial(4) → 4 × factorial(3) to get 3! we go down for 3!
// factorial(3) → 3 × factorial(2) to get 2! we go down for 2!
// factorial(2) → 2 × factorial(1) to get 1! we go down for 1!
// factorial(1) → 1 × factorial(0) to get 0! we go down for 0!
// factorial(0) → 1 //here we got the 0! now go again backward(backtraking) and fill the missing factorials right and get the ans
