
var x = document.querySelector("#demo");

var red = document.querySelector("#red");
var blue = document.querySelector("#blue");
var green = document.querySelector("#green");


var buttons = document.querySelectorAll("button");

buttons.forEach((item)=>{


item.onclick = (e)=>{

x.style.color = item.dataset.color;
x.style.textAlign = item.dataset.align;
e.preventDefault();
}
})

// ===========================================================

var todo = document.querySelector(".todo");

var add = document.querySelector(".add");

var addedTodo = document.querySelector(".addedTodo");


add.onclick = (e)=>{

if(todo.value == ""){
alert("Empty Todos not allowed ❌❌");
}

else{

var listItem = document.createElement("li");

addedTodo.append(listItem);


addedTodo.setAttribute("class","my-5 fs-lg fw-bold fg-success w-25 m-auto p-5 text-center");
listItem.setAttribute("style","cursor:pointer");

listItem.innerHTML = todo.value;

todo.value = "";

e.preventDefault();
}
}

//================================================================















