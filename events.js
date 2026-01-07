//event logic
function Sample1(){
alert("Hi");
}
let btnValue1=document.getElementById("demo1");
btnValue1.addEventListener("click",Sample1);
function Sample2(){
    alert("Hello!!");
}
let btnValue2=document.getElementById("demo2");
btnValue2.addEventListener("click",Sample2);
let headerValue = document.getElementById("header");
const mouseHover = () => {
   headerValue.style.color="blue";
}
let mouseOut = () => {
    headerValue.style.color="black";
}
headerValue.addEventListener("mouseover",mouseHover);
headerValue.addEventListener("mouseout",mouseOut);
let inputValue = document.getElementById("name");
let pvalue = document.getElementById("para");
const input_Value = () => {
let userValue = inputValue.value;
pvalue.textContent = userValue;
}
inputValue.addEventListener("input", input_Value);
