//variables in JS
var pname="Realme";
//ES6 keywords
let pdescript="Awesome";
const price=30000;
//Drawbacks of using 'var'
var pname="Samsung";
console.log(pname);//using same var name
for(var i=1;i<=10;i++){
    console.log("inner i value "+i);
}
console.log("outer i value"+i);//accessing 'i' value outside block
for(const i=1;i<=10;i++){  //TypeError(when i++ tries to change value const variable restricts it)
    console.log(i);
}
const pan_num=1213243434;
console.log(pan_num);

