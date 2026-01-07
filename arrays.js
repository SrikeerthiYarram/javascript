//arrays in js
//ways to create an array
let pnames = ["Realme","Samsung","Vivo","LG"];//literal syntax
let prices = new Array(20000,30000,50000,40000);//object syntax
//to get array values
console.log(pnames[1]);//access one value
for (let names of pnames){  //access all values
console.log(names);
}
//using forEach method
let names = pnames.forEach(
    (val) => {
      console.log(val);
    }
)
//to add elements
//using push, unshift, splice
pnames.push("OnePlus");//add at the end of array
console.log(names);
pnames.unshift("poco");//to add at beginning of array
console.log(pnames);
pnames.splice(2,0,"Oppo","Motto");//start index,delete count,values
console.log(pnames);
//remove element
//using pop,shift,splice,delete
pnames.pop(pnames);//pop-remove last element
console.log(pnames);
pnames.shift(pnames);//shift-remove first element
console.log(pnames);
pnames.splice(2,1);//splice-removes mentioned element
console.log(pnames);
delete pnames [1];//delete operator- deletes only value not memory
console.log(pnames);
//access portion of an array
//slice method
console.log(pnames.slice(2,4));//start with index 2(included)and end at index4(excluded)
console.log(pnames.slice(-4,-2));//count index from right
//searching values in array
//using methods like indexOf, lastindexOf,include,find
console.log(pnames.indexOf("Samsung"));//indexOf-returns first occurrence of element
console.log(pnames.lastIndexOf("Vivo"));//lastIndexOf-returns last occurrence of element
console.log(pnames.includes("Samsung"));//includes-checks if element is present or not not returns index
let res = pnames.find(name => name.length>5);//find-returns the first value that satisfies given condition
console.log(res);
//sorting of array
//using sort
console.log(pnames.sort());//ascending
console.log(pnames.reverse());//descending
//array advance methods(ES6+)
//reduce method
let sum = prices.reduce(  //sum of all values in an array
    (total,value) => {
        return total+value;
    }
)
console.log(sum);
//map method
let offerPrice = prices.map( //reducing prices from existing array
    (value) => {
        return value-5000;
    }
)
console.log(offerPrice);
//to concat two arrays
let pnames1 = ["poco","OnePlus"];
console.log(pnames.concat(pnames1));
//spread operator
let brands = [...pnames,...pnames1];
console.log(brands);