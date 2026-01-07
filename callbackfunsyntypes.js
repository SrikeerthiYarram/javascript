//callback function as anonymous function
let prices = [20000,30000,40000,50000];
const newprices = prices.map(
    (value) =>{               //callback-anonymous function(no name)
        return value-5000;
    }
)
console.log(newprices);
//callback function with name
function sample(){
    console.log("Hi");
}
function demo(callback){
    return callback;
}
demo(sample());
