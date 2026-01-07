//callback with synchronous execution
console.log("Hi");
let prices = [20000,30000,50000,40000];
const newprices = prices.filter(
    (value) => {
        return value>20000;

    }
);
console.log(newprices);
console.log("Hello!!");

