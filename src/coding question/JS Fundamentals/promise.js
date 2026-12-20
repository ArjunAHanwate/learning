//promise chaining
Promise.resolve(5)
  .then((value) => {
    console.log(value); // 5
    return value * 2; // returns 10
  })
  .then((value) => {
    console.log(value); // 10
    return value + 3; // returns 13
  })
  .then((value) => {
    console.log(value); // 13
  });

//   Promise chaining allows us to pass values from one .then() callback to the next. In this
//   example, the initial value is 5. The first callback returns 10,
//   and the second returns 13. Therefore, the output is 5, 10 and 13.

//defualt return will be undefined of a callback
Promise.resolve(5)
  .then((value) => {
    console.log(value);
    // No return statement
  })
  .then((value) => {
    console.log(value); // undefined
  });
