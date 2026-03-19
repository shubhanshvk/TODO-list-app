function loadTask(){
    let todos = JSON.parse(localStorage.getItem("todos")) || []
    let list = document.getElementById("todoList")
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        let li = document.createElement("li")
        li.innerHTML = `
        ${todo} <button class="del" onclick="delectTodo(${index})">X</button>
        `
        list.append(li)
    });
}


function addTask(){
    let input = document.getElementById("input")
    let text = input.value.trim()
    if(!text) return;

    let todos = JSON.parse(localStorage.getItem("todos")) || []
    todos.push(text)

    localStorage.setItem("todos", JSON.stringify(todos))
    input.value = "";
    loadTask()
}


function delectTodo(index){
    let todos = JSON.parse(localStorage.getItem("todos")) || []
    todos.splice(index, 1)

    localStorage.setItem("todos", JSON.stringify(todos));
    loadTask()
}

loadTask()