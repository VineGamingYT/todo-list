let list = []

function addItem() {
    let taskInput = document.getElementById("text-field")
    let taskValue = taskInput.value

    if(taskValue === "") {
        alert("Please add task!!!")
        return
    }

    list.push(taskValue)
    console.log(list)

    renderItem()

    taskInput.value = ""
}

function renderItem() {
    listStr = ""
    for(let i = 0; i < list.length; i++) {
        listStr += 
        `<li>
        ${list[i]}
        <button id="trash-btn" onclick="deleteItem(${i})"><i class="uil uil-trash-alt"></i></button>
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