//operators in JS
//Arithmetic Operators
let a=10, b=3;
console.log(a+b);//
console.log(a-b);//
console.log(a*b);//
console.log(a/b);//
console.log(a%b);//
console.log(a**b);//
console.log(b++);//b=4
console.log(a--);//a=9

//tricky
console.log(a+b+"Hi");//13Hi
console.log("Hi"+a+b);//Hi94
console.log("20"-"10");//10
console.log("20"*"10");//200
console.log("20"/"2");//10
console.log("20"/2);//10
console.log("30"/"Hi");//NaN
//Comparison Operators
let c=9;//literal syntax
console.log(a==c);//true
console.log(a===c);//true
let d=new Number(4);//object syntax
console.log(b==d);//true
console.log(b===d);//false
console.log(c!=d);//true
let e=4;
console.log(d!==e);//true
console.log(c>d);//true
console.log(d<e);//false
console.log(d<=e);//true
console.log(c>=a);//true
//Assignment operators
let x=12;
console.log(x);//12
x+=7;
console.log(x);//19
x-=3;
console.log(x);//16
x*=2;
console.log(x);//32
x/=4;
console.log(x);//8
x%=3;
console.log(x);//2
x**=3;
console.log(x);//8
//Logical operators
let y=9,z=3;
console.log(x<y&&y>z);//true
console.log(x>y||y<z);//false
console.log(!(x<y));//false
//Bitwise operators
let p=2,q=3;
console.log(p&q);//2
console.log(p|q);//3
console.log(p^q);//1
console.log(~p);//-3
console.log(p<<1);//4
console.log(q>>1);//1


