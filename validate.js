//validation logic
function validate(){
    //request data gathering logic
    let userName = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let regex = /[a-z][A-Z]/;//regular expression
    //validation logic
    if(userName == ""){
        alert("Please enter the username");
        return false;
    }
    if(password == ""){
        alert("please enter password");
        return false;
    }
    if(password.length<8 || password.length>12){
        alert("password should be minimum 8 characters & maximum 12 characters");
        return false;
    }
    if(!regex.text(password)){
        alert("password should be combination of capital, small letters and numbers");
        return false;
    }
    return true;
}