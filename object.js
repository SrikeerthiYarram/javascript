//objects in js
const movieInfo = {
    title:  "Maharshi",
    hero: "Mahesh Babu",
    director: "Vamshi Paidipally"
};
//how to get director  name
console.log(movieInfo.director);
console.log(movieInfo["hero"]);
//for in loop to display all values
for (let item in movieInfo) {
console.log(movieInfo[item]);
}
//advanced methods
//Object.keys to retrieve only properties of an object
Object.keys(movieInfo).forEach(
    (key) => {
       console.log(key);
    }
);
//Object.values to retrieve only values of an object
Object.values(movieInfo).forEach(
    (value) => {
       console.log(value);
    }
);
//Object.entries to retrieve properties with values
Object.entries(movieInfo).forEach(
    (entry) => {
       console.log(entry[0] + ": "+entry[1]);
    }
);
for (let item in movieInfo) {
console.log(item+":"+movieInfo[item]);
}
for (let [item,itemval] of Object.entries(movieInfo) ) {
console.log(item+":"+itemval);
}
//nested object
const myObj = {
    name: "John",
    age:30,
    cars: [
        {name:"Ford",models:["flesta","focus","Mustang"]},
        {name:"BMW",models:["320","x3","x5"]},
        
    ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
    products:[
        {pid:101,pname:"Drone",price:15000},
        {pid:102,pname:"AC",price:30000}
    ],
    shippingAddress:{street:"Dakshan bazar",pincode:523169,area:"Yvpalem"},
    userinfo:{name:"keerthi",id:101},
};
console.log(cartItems.userinfo.name);