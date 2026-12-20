

//using while loop 2 pointer

const str = "120921";
let start = 0;
let end = str.length - 1
let count = 0;
console.log(start+" start")
console.log(end+" end")

while(start < end){
  if(str.charAt(start) == str.charAt(end)){
    count++;
  }else{
    console.log("Its not a palidrome")
    break;
  }
  start++;
  end--;
}

if(count == str.length/2){console.log("Its a palidrome")}