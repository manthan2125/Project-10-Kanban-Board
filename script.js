let tasksData = {}
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const tasks = document.querySelectorAll('.task');
const columns = [todo, progress, done]
let dragElement = null;

function addTask(title, desc, column){
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true");
    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `;
    column.appendChild(div);
    div.addEventListener("drag", (e) => {
        dragElement = div;
    });

    const deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click", () => {
        div.remove();
        updateTaskCount();
    });
    return div;
}

function updateTaskCount(){
    //  Count Logic + Local Storage
    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        // tasks is an array like collection

        // Local Storage Logic 
        tasksData[col.id] = Array.from(tasks).map((t) => {
                return{
                    title : t.querySelector("h2").innerText,
                    desc : t.querySelector("p").innerText
                }
        })
        // console.log(tasksData);
        localStorage.setItem("tasks", JSON.stringify(tasksData));
        count.textContent = tasks.length;
    });
}

// Local Storage -> Here we are reading data from local storage
if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"));
    // data is an object -> objects par for-in loop lga skte hain.
    for (const col in data){ // col here rep keys in data object
        const column = document.querySelector(`#${col}`);
        //    data[col] -> is an array of task 
        data[col].forEach(task => {
            addTask(task.title,task.desc, column);
        });
    };
    updateTaskCount();
}

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        dragElement = task;
    })
});

function addDragEventOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        // console.log("Dropped", dragElement, column);
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updateTaskCount();
    })

}
addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

// Modal Related Logic 
const toggleModalBtn = document.querySelector('#toggle-modal');
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg");
const addTaskBtn = document.querySelector("#add-new-task");


toggleModalBtn.addEventListener("click", () => {
    modal.classList.toggle("active");
})
// Nice Feature 
modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
})

// Creating New Task 
addTaskBtn.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-desc-input").value;
    
    addTask(taskTitle,taskDesc,todo);
    updateTaskCount();
    modal.classList.remove("active");

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";
})
