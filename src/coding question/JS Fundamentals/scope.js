// var shares one binding; let creates a separate binding for each loop iteration.
// The callbacks capture those bindings through a closure.
for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    //to print in the single line
    process.stdout.write(i + " ");
  }, 100);
}

//prints 4,4,4
for (let j = 1; j <= 3; j++) {
  setTimeout(() => {
    console.log(j);
  }, 100);
}
// prints 1,2,3
