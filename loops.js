//loops in JS
//for loop
console.log("for loop");
for(let i = 1;i <= 10; i++){ 
console.log(i);
}
//while loop
let j = 1; 
console.log("while loop");  
while(j<=10){
    console.log(j);
    j++;
}
//do-while loop
let k = 1;
do{
    console.log(k);
    k++;
}while(k <= 10);
//new loops in ES6
//forin,forof: used to retrieve data from iterables(strings,arrays,objects)
let p_names=["Realme","Samsung","Vivo","Apple"];
for(let names of p_names){  //retrieve values
    console.log(names);
}
for(let names in p_names){  //retrieve the index value
    console.log(p_names[names]);
}
let empinfo={
    emp_id:1001,
    ename:"keerthi",
    esalary:60000
}
for(let info in empinfo){
    console.log(empinfo[info]);
}
//how to retrieve from string
let cname="Vignan";
for(char in cname){    //using for in
    console.log(cname[char]);
}
for(char of cname){    //using for of
    console.log(char);
}
