interface Task{
    id:number,
    title:string,
    description:string,
    completed:boolean;
    color:string;
    archived:boolean;
}
const colors: string[] = [
    "#ffffff",
    "#f28b82",
    "#fbbc04",
    "#fff475",
    "#ccff90",
    "#a7ffeb",
    "#cbf0f8",
    "#aecbfa",
    "#d7aefb",
    "#fdcfe8"
];
let tasks: Task[]=JSON.parse(
    localStorage.getItem("tasks") || "[]");
console.log(tasks);

const titleinput =document.getElementById("title")as HTMLInputElement
const descriptioninput=document.getElementById("description")as HTMLTextAreaElement
const addtaskbtn=document.getElementById("addtaskbtn") as HTMLButtonElement
const taskcontainer= document.getElementById("taskcontainer") as HTMLDivElement
const searchinput = document.getElementById("search") as HTMLInputElement;
const notesbtn = document.getElementById("notesbtn") as HTMLDivElement;
const completedbtn=document.getElementById("completedbtn")as HTMLDivElement;
const archivebtn = document.getElementById("archivebtn") as HTMLDivElement;

function addtask(title:string,description:string){
console.log("addtask function called!");
const newtask:Task={
id:Date.now(),
title:title,
description:description,
color: "colors[Math.floor(Math.random() * colors.length)]",
completed:false,
archived:false
};
console.log("new task:",newtask);
tasks.push(newtask);
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
return newtask;
}


addtaskbtn.addEventListener("click",()=>{
    const title = titleinput.value;
    const description = descriptioninput.value;
    addtask(title,description);
titleinput.value="";
descriptioninput.value="";

});
function displaytask(task: Task){
    
    const card=document.createElement("div");
    card.className="task-card";
    card.style.backgroundColor=task.color;

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";
    
    const archivebtn = document.createElement("button");
    archivebtn.textContent="Archive";
    const unarchivebtn = document.createElement("button");
    unarchivebtn.textContent = "Unarchive";

    const title = document.createElement("h3");
    title.textContent=task.title;
    const description = document.createElement("p");
    description.textContent=task.description;

    if (task.completed){
        title.style.textDecoration="line-through";
    }
    
    const checkbox = document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=task.completed;

     checkbox.addEventListener("change",()=>{
        task.completed=checkbox.checked;
        renderTasks();

            title.style.textDecoration=
            task.completed? "line-through":"none";
        
        localStorage.setItem("tasks", JSON.stringify(tasks));
    });
    
    deletebtn.addEventListener("click", () => {
    tasks = tasks.filter(item => item.id !== task.id);

        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    });
    archivebtn.addEventListener("click", () => {
    task.archived = true;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    renderTasks()
});
unarchivebtn.addEventListener("click", () => {
    task.archived = false;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    renderTasks();
});
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(checkbox);
    card.appendChild(deletebtn);
    if (task.archived) {
    card.appendChild(unarchivebtn);
} else {
    card.appendChild(archivebtn);
}

    taskcontainer.appendChild(card);
}
let currentView: "notes" | "completed" | "archived" = "notes";

function renderTasks() {
    taskcontainer.innerHTML = "";;

    let filteredTasks = tasks;

    if (currentView === "notes") {
        filteredTasks = tasks.filter(task => !task.archived);
    } 
    else if (currentView === "completed") {
        filteredTasks = tasks.filter(task => task.completed && !task.archived);
    }
    else if (currentView === "archived") {
        filteredTasks = tasks.filter(task => task.archived);
    }

    const searchText = searchinput.value.toLowerCase().trim();

    if (searchText) {
        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(searchText) ||
            task.description.toLowerCase().includes(searchText)
        );
    }

    [...filteredTasks].sort((a, b) => b.id - a.id).forEach(task => {
    displaytask(task);
});
    }
notesbtn.addEventListener("click", () => {
    currentView = "notes";
    renderTasks();
});

completedbtn.addEventListener("click", () => {
    currentView = "completed";
    renderTasks();
});

archivebtn.addEventListener("click", () => {
    currentView = "archived";
    renderTasks();
});

searchinput.addEventListener("input", () => {
    renderTasks();
});
renderTasks();
