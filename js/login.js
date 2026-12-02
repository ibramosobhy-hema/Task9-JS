
function signUp(){

var userName = document.getElementById("username").value;
var userMail = document.getElementById("usermail").value;
var userPass = document.getElementById("userpass").value;
var confirmPass = document.getElementById("confirmpass").value;
var errorMessage = document.getElementById("warning");
var createAcc = document.getElementById("createAcc");

errorMessage.setAttribute("class","bg-danger bg-20 fg-emphasis-danger text-center p-5 rounded-5");


if(userName == "" && userMail == "" && userPass == "" && confirmPass == "" )
{
errorMessage.innerHTML= "Enter Data";
return false;
}
else if (userName.length < 3 || userName.length > 15){
errorMessage.innerHTML = "Username must be between 3 and 12 chars";
return false;
}
else if(userMail.indexOf("@",3) == -1 || userMail.includes(".com") == false || userMail.length < 12){
errorMessage.innerHTML = "Enter valid email";
return false;
}
else if(userPass == ""){
errorMessage.innerHTML = "Enter password";
return false;
}
else if(userPass.length < 8 || userPass.length > 21){
errorMessage.innerHTML = "Password must be between 8 and 21 chars";
return false
}
else if (confirmPass !== userPass){
errorMessage.innerHTML = "Passwords don't match! "
return false;
}
else{
createAcc.setAttribute("class","my-5 w-100 p-5 form-control bg-success fg-white");
errorMessage.setAttribute("class", "visibility-visible-hidden");
return true;
}
}
// console.log(errorMessage);