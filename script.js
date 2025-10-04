//Multiple Input Form

let list = []

function addItem() {
    let taskInput = document.getElementById("text-field")
    let priorityInput = document.getElementById("priority-field")
    let taskValue = taskInput.value
    let priorityValue = priorityInput.value

    if(taskValue === "") {
        alert("Please add task!!!")
        return
    }

    list.push({
        title: taskValue,
        priority: priorityValue
    })
    console.log(list)

    renderItem()

    taskInput.value = ""
    priorityInput.value = ""
}

function renderItem() {
    listStr = ""
    for(let i = 0; i < list.length; i++) {
        listStr += 
        `<li>
        ${list[i].title} - ${list[i].priority}
        <button id="trash-btn" onclick="deleteItem(${i})">
        <i class="uil uil-trash-alt"></i>
        </button>
        </li>`
    }
    
    let taskList = document.getElementById("task-list")
    taskList.innerHTML = listStr
}

function deleteItem(index) {
    list.splice(index, 1)
    renderItem()
    console.log(list);
}

function deleteAllItem() {
    list.splice(0, list.length)
    renderItem()
    console.log(list);
}