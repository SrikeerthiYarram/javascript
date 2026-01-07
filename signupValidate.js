//validation logic
function validate(){
    //request data gathering logic
    let userName = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confpassword = document.getElementById("confpass").value;
    let genders = document.getElementsByName("gender");
    let dob = document.getElementById("dob").value;
    let mobilenum = document.getElementById("mobno").value;;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;
    let qualification = document.getElementById("qualification").value;
    let skills = document.getElementById("skills");
    let shifts = document.getElementsByName("shift");
    let resume = document.getElementById("resume");
    let regex1 = /[a-z]/;//regular expression
    let regex2 = /[A-Z]/;
    let regex3 = /[0-9]/;
    let mobregex = /^[0-9]{10}$/;



    //username-validation 
    if(userName == ""){
        alert("Please enter the username");
        return false;
    }
    //password-validation
    if(password == ""){
        alert("please enter password");
        return false;
    }
    if(password.length<8 || password.length>12){
        alert("password should be minimum 8 characters & maximum 12 characters");
        return false;
    }
    if(!regex1.test(password)||!regex2.test(password)||!regex3.test(password)){
        alert("password should be combination of capital, small letters and numbers");
        return false;
    }
    //confirmPassword-validation
    if(confpassword!=password){
        alert("password not matched");
        return false;
    }
  //gender-validation  
let genderSelected = false;
for(let i = 0; i < genders.length; i++) {
    if(genders[i].checked) {
        genderSelected = true;
        break;
    }
}
if(!genderSelected) {
    alert("Please select your gender");
    return false;
}
//dob-validation
if(dob == ""){
    alert("please enter your Date Of Birth");
    return false;
}
//mobileNumber-validation
    if(mobilenum == ""){
        alert("please enter mobile number");
        return false;
    }
   // if(mobilenum.length<10){
     //   alert("mobile number should be 10 digits");
       // return false;
    //}
    if(!mobregex.test(mobilenum)){
        alert("Mobile number should be only  digits ");
        return false;
    }
    //email-validation
    if(email == ""){
        alert("please enter your email");
        return false;
    }
   //address-validation
   if(address == "") {
    alert("Please enter your address");
    return false;
}
//qualification-validation
if(qualification == "") {
    alert("Please select your qualification");
    return false;
}
//skills-validation
if(skills.selectedOptions.length === 0){
    alert("Please select at least one skill");
    return false;
}
//preferred shift-validation
let shiftSelected = false;
for(let i = 0; i < shifts.length; i++) {
    if(shifts[i].checked) {
        shiftSelected = true;
        break;
    }
}
if(!shiftSelected) {
    alert("Please select your preferred shift");
    return false;
}
//resume upload-validation
if (resume.files.length === 0) {
    alert("Please upload your resume");
    return false;
}
    return true;
}
//Object.assign(document.getElementById("header").style,{
 //color:"red",
 //textAlign:"center"
//})