const taskList = document.getElementById("taskList");

async function loadTasks() {

    const res = await fetch("/tasks");
    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task";

        div.innerHTML = `
            <h2>${task.title}</h2>
            <p>${task.description}</p>
            <p>Status : ${task.status}</p>

            <div class="actions">
                <button class="complete" onclick="completeTask('${task._id}')">Complete</button>
                <button class="delete" onclick="deleteTask('${task._id}')">Delete</button>
            </div>
        `;

        taskList.appendChild(div);

    });

}

document.getElementById("addTask").addEventListener("click", async () => {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const status = document.getElementById("status").value;

    if(title==="" || description===""){
        alert("Please fill all fields");
        return;
    }

    await fetch("/tasks",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            title,
            description,
            status
        })

    });

    document.getElementById("title").value="";
    document.getElementById("description").value="";
    document.getElementById("status").value="Pending";

    loadTasks();

});

async function deleteTask(id){

    await fetch(`/tasks/${id}`,{
        method:"DELETE"
    });

    loadTasks();

}

async function completeTask(id){

    await fetch(`/tasks/${id}`,{
        method:"PUT"
    });

    loadTasks();

}

loadTasks();