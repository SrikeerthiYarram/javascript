//functions in js
function showMsg(){  //without parameters
    console.log("Hi");
}
showMsg();
//function-with parameters
function sumOfNumbers(a,b){
    console.log(a+b);
}
sumOfNumbers(10,20);//argument passing
//return a value from function
function mulOfNumbers(a,b){
    let c = a*b;
    return c;
}
mulOfNumbers(12,3);
//ES6 new functions
//arrow function
const arrDemo = () => {   //=> is fat arrow notation
 console.log("Array function Demo");
}
//arrow function with parameter
const addNumbers = (a,b) =>{
    
    console.log(a+b);
}

addNumbers(12,9);
//In a simple way
const addNum1 = (a,b) => a+b;  //implicit return
 let sum = addNum1(10,30);
console.log(sum);

//with return
const mulNum = (a,b) => {return a*b}
let result = mulNum(12,3);
console.log(result);
//print two values
const printNumbers = (a,b) => {
    console.log(a);
    console.log(b);
    
}
printNumbers(12,5);
//rest parameter
const printNumbers1 = (a,b,...c) => {
    console.log(a);
    console.log(b);
    console.log(...c);
}
printNumbers1(10,20,30,40,50);
//default parameters
const sumNumbers = (a=10,b) => {
 console.log(a+b);
}
sumNumbers(undefined,12);


