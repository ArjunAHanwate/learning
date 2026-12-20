function doPower(number, power) {
  if (power == 0) {
    return 1;
  }

  return number * doPower(number, power - 1);
}

console.log(doPower(2, 5));

// raise to power 5 = 2*2*2*2*2
