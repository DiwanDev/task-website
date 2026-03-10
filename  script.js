function addTask(){

let input = document.getElementById("taskInput")

let task = input.value

let li = document.createElement("li")

li.innerText = task
//create delete button for tasks
let delBtn = document.createElement("button")
delBtn.innerText = "Delete"
delBtn.onclick = function() {
    document.getElementById("taskList").removeChild(li)
}
li.appendChild(delBtn)

document.getElementById("taskList").appendChild(li)

input.value = ""

li.appendChild(delBtn)
}