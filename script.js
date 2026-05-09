const inputBox =
document.getElementById("input-box");

const listContainer =
document.getElementById("list-container");

const taskStats =
document.getElementById("task-stats");

// Add Task

function addTask(){

    if(inputBox.value === ''){

        alert("Please enter a task");

    }

    else{

        let li =
        document.createElement("li");

        li.innerHTML = `
            ${inputBox.value}
            <span>
                <i class="bi bi-trash"></i>
            </span>
        `;

        listContainer.appendChild(li);

    }

    inputBox.value = "";

    saveData();

    updateTaskStats();
}

// Click Events

listContainer.addEventListener(
"click",
function(e){

    if(e.target.tagName === "LI"){

        e.target.classList.toggle("checked");

        saveData();

        updateTaskStats();
    }

    else if(
        e.target.tagName === "SPAN" ||
        e.target.tagName === "I"
    ){

        const li =
        e.target.closest("li");

        li.remove();

        saveData();

        updateTaskStats();
    }

},
false
);

// Save Data

function saveData(){

    localStorage.setItem(
        "todo-data",
        listContainer.innerHTML
    );
}

// Show Data

function showTask(){

    listContainer.innerHTML =
    localStorage.getItem("todo-data");

    updateTaskStats();
}

showTask();

// Update Stats

function updateTaskStats(){

    const totalTasks =
    document.querySelectorAll(
        "#list-container li"
    ).length;

    const completedTasks =
    document.querySelectorAll(
        ".checked"
    ).length;

    taskStats.innerHTML =
    `${completedTasks} of ${totalTasks} tasks completed`;
}

// Clear All

function clearAllTasks(){

    listContainer.innerHTML = "";

    saveData();

    updateTaskStats();
}