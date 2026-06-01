let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

function addTask(){

let taskText =
document.getElementById("taskInput").value;

if(taskText===""){
alert("Enter a task");
return;
}

tasks.push({
name:taskText,
completed:false
});

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();

document.getElementById(
"taskInput"
).value="";
}

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();
}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();
}

function displayTasks(){

let output="";

tasks.forEach((task,index)=>{

output += `
<div class="task">

<h3>
${task.completed ? "✅" : "⏳"}
${task.name}
</h3>

<button onclick="toggleTask(${index})">
${task.completed
? "Mark Pending"
: "Mark Complete"}
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>
`;
});

document.getElementById(
"taskList"
).innerHTML=output;
}

displayTasks();