
const form = document.querySelector('form')
const task = document.querySelector('.task') 
const inp1 = document.querySelector('#title');
const inp2 = document.querySelector('#description');
const inp3 = document.querySelector('#option');
const inp4 = document.querySelector('input[type="date"]');
const total = document.querySelector('#total')
const completed = document.querySelector('#completed')
const pending = document.querySelector('#pending')
const btn = document.getElementById("themeToggle");
const card = document.querySelector(".tasks");
const output = document.querySelector(".output");
const setBtn = document.querySelector('#setBtn')
const removeBtn = document.querySelector('#removeBtn')
const hasBtn = document.querySelector('#hasBtn')
const dataset = document.querySelector('#datasetBtn')
const tasks = document.querySelector('.tasks')
const clear = document.querySelector('.clear')
const input = document.querySelector("#demoInput");
const compareBtn = document.querySelector("#compareBtn");
const propertyResult = document.querySelector("#propertyResult");
const attributeResult = document.querySelector('#attributeResult');
const idValue = document.querySelector("#idValue");
const statusValue = document.querySelector("#statusValue");
const categoryValue = document.querySelector("#categoryValue");
const camp = document.querySelector("#camp");
const dashboard = document.querySelector('#dashboard')
const part1 = document.querySelector("#part1");
const part2 = document.querySelector("#part2");
const part3 = document.querySelector("#part3");
const part4 = document.querySelector("#part4");
const pages = document.querySelectorAll(".page");
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("childs");
const log = document.getElementById("log");
const dom = document.querySelector("#dom");
const searchTask = document.getElementById("searchTask");

document.body.classList.add("dark-mode");
btn.innerHTML = "☀️";

searchTask.addEventListener("input", () => {

    const searchValue = searchTask.value.toLowerCase();

    const tasks = document.querySelectorAll(".task-list");

    tasks.forEach(task => {

        const title = task.querySelector("h3").textContent.toLowerCase();

        if(title.includes(searchValue)){
            task.style.display = "grid";
        }
        else{
            task.style.display = "none";
        }

    });

});

const taskArr = JSON.parse(localStorage.getItem("tasks")) || [];
let updateIndex = null;

const ui = () => {

    task.innerHTML = `
    <div class="heading list">
        <h3>Task Name</h3>
        <h3>Priority</h3>
        <h3>Due Date</h3>
        <h3>Description</h3>
        <h3>Actions</h3>
    </div>`;

    taskArr.forEach((elem, index) => {

        task.innerHTML += `
        <div class="task-list list">
            <h3 class="title">
                <input
                    type="checkbox" class="check"
                    ${elem.completed ? "checked" : ""}
                    onchange="toggleComplete(${index})"
                >
                ${elem.title}
            </h3>

            <h3>${elem.priority}</h3>
            <h3>${elem.date}</h3>
            <h3>${elem.description}</h3>

            <div id="action">
                <span id="edit" onclick="editBtn('${elem.title}')">
                    <i class="ri-edit-box-line"></i>
                </span>

                <span id="delete" onclick="deleteBtn(${index})">
                    <i class="ri-delete-bin-line"></i>
                </span>
            </div>
        </div>`;
    });

    total.textContent = taskArr.length;

    const completedCount = taskArr.filter(task => task.completed).length;

    completed.textContent = completedCount

    pending.textContent = taskArr.length - completedCount
}

ui();

const deleteBtn = (index) => {
    taskArr.splice(index, 1);
    saveTasks();
    ui()
}

const editBtn = (title) => {
    let titles = taskArr.find((elem) => elem.title === title);
    updateIndex = taskArr.findIndex((elem) => elem.title === title);

    inp1.value = titles.title
    inp2.value = titles.description
    inp3.value = titles.priority
    inp4.value = titles.date

    ui()
}

function toggleComplete(index){
    taskArr[index].completed =
        !taskArr[index].completed;

    saveTasks();
    ui();
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    let obj = {
        title: inp1.value,
        description: inp2.value,
        priority: inp3.value,
        date: inp4.value,
        completed: false
    };

    if(updateIndex !== null){
        obj.completed = taskArr[updateIndex].completed;
        taskArr[updateIndex] = obj;
        updateIndex = null;
    }else{
        taskArr.push(obj);
    }

    saveTasks();
    ui();
    form.reset();
});

function print(msg){
    log.innerHTML += `<p>${msg}</p>`;
}

const bubbleBtn = document.getElementById("bubble");
const captureBtn = document.getElementById("capture");
const clearBtn = document.getElementById("clear");

let mode = "bubble";


// Bubble listeners
//Event sabse outer element se start hota hai aur target element tak jata hai
child.addEventListener("click", () => {
    if(mode === "bubble") print("Child");
});

parent.addEventListener("click", () => {
    if(mode === "bubble") print("Parent");
});

grandparent.addEventListener("click", () => {
    if(mode === "bubble") print("Grandparent");
});

// Capture listeners
//Event target element se start hota hai aur upar ki taraf jata hai
grandparent.addEventListener("click", () => {
    if(mode === "capture") print("Grandparent");
}, true);

parent.addEventListener("click", () => {
    if(mode === "capture") print("Parent");
}, true);

child.addEventListener("click", () => {
    if(mode === "capture") print("Child");
}, true);

bubbleBtn.addEventListener("click", () => {
    log.innerHTML = "";
    mode = "bubble";
    print("Bubble Mode Active");
    print("Now click Child Button");
});

captureBtn.addEventListener("click", () => {
    log.innerHTML = "";
    mode = "capture";
    print("Capture Mode Active");
    print("Now click Child Button");
});

clearBtn.addEventListener("click", () => {
    log.innerHTML = "";
});

function showPage(id){
    pages.forEach(page => {
        page.style.display = "none";
    });

    const page = document.getElementById(id);
    page.style.display = page.dataset.display;
}

document.getElementById("dashboard").addEventListener("click", () => showPage("part1"));
document.getElementById("camp").addEventListener("click", () => showPage("part2"));
document.getElementById("dom").addEventListener("click", () => showPage("part3"));
document.getElementById("tree").addEventListener("click", () => showPage("part4"));

compareBtn.addEventListener(('click'), ()=>{
    propertyResult.textContent = input.value;
    attributeResult.textContent = input.getAttribute('value');
})

btn.addEventListener("click", () => {
    result.innerHTML = `
        Property: ${input.value} <br>
        Attribute: ${input.getAttribute("value")}
    `;
});

getBtn.addEventListener("click", () => {
    outputs.textContent =
    card.getAttribute("data-status");
    updateCard()
});

setBtn.addEventListener('click', ()=>{
    card.setAttribute('data-status', 'completed')
    outputs.textContent = card.getAttribute('data-status')
    updateCard()
})

removeBtn.addEventListener('click', ()=>{
    card.removeAttribute('data-category')
    outputs.textContent = 'data-category removed'
    updateCard()
})
hasBtn.addEventListener('click', ()=>{
    outputs.textContent = card.hasAttribute('data-id')
    updateCard()
})

dataset.addEventListener('click', ()=>{
    outputs.textContent = JSON.stringify(tasks.dataset)
})
clear.addEventListener('click', ()=>{
    outputs.textContent = ''
    updateCard()
})
// aside end



function updateCard() {
    idValue.textContent =
    card.getAttribute("data-id") || "Removed";

    statusValue.textContent =
    card.getAttribute("data-status") || "Removed";

    categoryValue.textContent =
    card.getAttribute("data-category") || "Removed";
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(taskArr)
    );
}


//theame
btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        btn.innerHTML = "☀️";
        localStorage.setItem(
            "darkMode",
            "enabled"
        );
    }else{
        btn.innerHTML = "🌙";
        localStorage.setItem(
            "darkMode",
            "disabled"
        );
    }
});




