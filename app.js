let tasks = [];

let input = document.getElementById("taskInput");
let addButton = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let counter = document.getElementById("counter");
let empty = document.getElementById("empty");


addButton.onclick = function () {

    let text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";

    showTasks();
};


function showTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        li.className = "task";

        if (tasks[i].completed) {
            li.classList.add("done");
        }

        li.innerHTML = `
            <div class="check"></div>

            <span class="task-text">
                ${tasks[i].text}
            </span>

            <button class="delete">🗑️</button>
        `;


        li.querySelector(".check").onclick = function () {

            tasks[i].completed = !tasks[i].completed;

            showTasks();
        };


        li.querySelector(".delete").onclick = function () {

            tasks.splice(i, 1);

            showTasks();
        };


        taskList.appendChild(li);
    }


    counter.textContent = tasks.length + " tasks";


    if (tasks.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }
}