interface task{
    id:number,
    title:string,
    description:string,
    completed:boolean;
    color:string;
}
const task1:task={
    id:1,
    title:"learn ",
    description:"understand interface",
    completed:false,
    color:"white",
};

console.log(task1);
let tasks: task[]=[];
tasks.push(task1);
console.log(tasks);

const titleinput =document.getElementById("title")as HTMLInputElement
const descriptioninput=document.getElementById("description")as HTMLTextAreaElement
const addtaskbtn=document.getElementById("addtaskbtn") as HTMLButtonElement
const taskcontainer= document.getElementById("taskcontainer") as HTMLDivElement
function addtask(title:string,description:string){
const newtask:task={
id:Date.now(),
title:title,
description:description,
color:"white",

completed:false
};
tasks.push(newtask);
displaytask(newtask);
return newtask;
}

addtask("learn typescript","practice interface");
addtask("learn JavaScript","practice array methods")

addtaskbtn.addEventListener("click",()=>{
    const title = titleinput.value;
    const description = descriptioninput.value;
    addtask(title,description);
titleinput.value="";
descriptioninput.value="";

});
function displaytask(task: task){
    
    const card=document.createElement("div");
    card.className="task-card";
    card.style.backgroundColor=task.color;
    const colors=[];

     const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";



    deletebtn.addEventListener("click", () => {
        tasks = tasks.filter(item => item.id !== task.id);
        card.remove();
    });
    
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
        if (task.completed){
            title.style.textDecoration="line-through";
        }else{
            title.style.textDecoration="none";
        }
        
    });
    
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(checkbox);
    card.appendChild(deletebtn);

    taskcontainer.appendChild(card);
}