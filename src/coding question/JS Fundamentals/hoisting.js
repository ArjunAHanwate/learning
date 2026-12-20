// will check the hoisting output for these

//as var supportts the hoisting sho it should print the undefined
console.log(a);
var a = 10;

// and as let does not supports the hoisting fully it will give the referece error
// (ReferenceError: Cannot access 'b' before initialization)
console.log(b);
let b = 20;

//same const also does not support fully hosting
//ReferenceError: Cannot access 'c' before initialization
console.log(c);
const c = 50;
