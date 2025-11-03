let input =document.querySelector(".input")
let add =document.querySelector(".submit")
let taskDiv =document.querySelector(".tasks")
let array =[]


if(localStorage.getItem("tasks")){
    array=JSON.parse(localStorage.getItem("tasks"))
}
getTask()
add.onclick= function(){
    if(input.value!==""){
        addTaskToArray(input.value)
        input.value=""
    }
}
taskDiv.addEventListener("click",(e)=> {
    if(e.target.classList.contains("del")){
        e.target.parentElement.remove()
    removeFromLocalStorage(e.target.parentElement.getAttribute("data-id"))
    }
    if(e.target.classList.contains("task")){
        e.target.classList.toggle("done")
        toggleStatus(e.target.getAttribute("data-id"))
    }
})



function addTaskToArray(taskText){
    const task={
        id: Date.now(),
        title: taskText,
        completed:false
    }
    array.push(task)
    addElmentToPage(array)
    addTaskToLocalStorage(array)
}

function addElmentToPage(array){
    taskDiv.innerHTML=""
    array.forEach(task => {
        let div =document.createElement("div")
        div.className="task"
        if (task.completed) {
            div.className = "task done ";
        }
        div.setAttribute("data-id", task.id)
        div.appendChild(document.createTextNode(task.title))
        let span =document.createElement("span")
        span.className = "del";
        span.appendChild(document.createTextNode("Dlete"))
        div.appendChild(span)
        taskDiv.appendChild(div)
    });
}

function addTaskToLocalStorage(array){
    window.localStorage.setItem("tasks", JSON.stringify(array))
}

function getTask(){
    data =window.localStorage.getItem("tasks")
    if(data){
        let task=JSON.parse(data)
        addElmentToPage(task)
    }

}
function removeFromLocalStorage(taskId){
    array = array.filter((task) =>  task.id != taskId)
    addTaskToLocalStorage(array)
}
function toggleStatus(taskId){
    for(i=0; i<array.length; i++){
        if(array[i].id== taskId ){
            array[i].completed==false ?array[i].completed=true :array[i].completed=false
        } 
    }
    addTaskToLocalStorage(array)
}