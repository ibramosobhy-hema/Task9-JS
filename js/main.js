
function convertToPound(){

const result = document.getElementById("result");
const dollar = document.getElementById("dollar").value;
const multiple = 50;

if(dollar == ""){
result.innerHTML = "Please enter a valid number";
return false
}

else if(isNaN(dollar)){
result.innerHTML = "Please enter a valid number not a text";
return false
}

else if(dollar < 0){
result.innerHTML = "Please enter a positive number";
return false
}

else if(dollar == 0){
result.innerHTML = "Please enter a positive number > 0";
return false
}
else{
 result.innerHTML = Number(dollar) * multiple + " Egyption Pound🤑";
  return false;
}

}

