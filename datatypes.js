//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof(empid));//number
var emobilenumber = 9555356564;
console.log(typeof(emobilenumber));//number
var esalary = 45000.99;
console.log(typeof(esalary));//number
var ename = "mahesh";
console.log(typeof(ename));//string
var c_employee=true;
console.log(typeof(c_employee));//boolean
var pf;
console.log(typeof(pf));//undefined
var esi=null;
console.log(typeof(esi));//object
var desg=["developer","HR","Manager"];
console.log(typeof(desg));//object
var cust_info={
    c_id:2001,
    c_name:"Keerthi",
    Address:"Guntur"


}
console.log(typeof(cust_info));//object

//Advanced Datatypes ES-6
var tcsTurnover=BigInt(131311234444);
console.log(typeof(tcsTurnover));//bigint
var p_name=Symbol("Samsung");
console.log(typeof(p_name));//symbol
var pname_1=Symbol("Samsung");
console.log(typeof(pname_1));//symbol
console.log(p_name==pname_1);