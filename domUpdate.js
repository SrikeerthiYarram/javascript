//DOM methods
document.getElementById("info").innerHTML="Top college in AP";
//apply style to html 
document.getElementById("first").style.color="Red";
//add class to a tag in js
document.getElementById("info").setAttribute("class","demoClass");
//adding  h2 element to html using js
const result = document.createElement("h2");
result.innerText="Welcome to CSE";
document.body.appendChild(result);