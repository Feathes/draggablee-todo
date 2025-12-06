let tasksdata = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let dragelement = null;
const tasks = document.querySelectorAll(".task");

function addtask(title, desc, column) {
  const newtask = document.createElement("div");
  newtask.classList.add("task");
  newtask.setAttribute("draggable", "true");
  newtask.innerHTML = `  <h2>${title}</h2>
                    <p>${desc}</p>
                    <button>Delete</button>`;

  column.appendChild(newtask);
  newtask.addEventListener("drag", () => {
    dragelement = newtask;
  });
  const deletebutton=newtask.querySelector("button")
  deletebutton.addEventListener("click",()=>{
    newtask.remove()
    updatetaskcouunt()
  })

  return newtask;
}

function updatetaskcouunt() {
  [todo, progress, done].forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    tasksdata[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksdata));
    count.innerHTML = tasks.length;
  });
}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
      addtask(task.title, task.desc, column);
    });

    updatetaskcouunt();
  }
}

tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    dragelement = task;
  });
});

function adddragevents(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragelement);
    column.classList.remove("hover-over");

    updatetaskcouunt();
  });
}

adddragevents(todo);
adddragevents(progress);
adddragevents(done);

// modal realted working
const togglemodalbutton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".bg");
const addtaksbutton = document.querySelector("#add-new-task");

togglemodalbutton.addEventListener("click", () => {
  modal.classList.toggle("active");
});

modalbg.addEventListener("click", () => {
  modal.classList.remove("active");
});

// addin a new task
addtaksbutton.addEventListener("click", () => {
  let tasktitle = document.querySelector("#task-title").value;
  let taskdesc = document.querySelector("#task-desc").value;

  addtask(tasktitle, taskdesc, todo);
  updatetaskcouunt();
 document.querySelector("#task-title").value=""
   document.querySelector("#task-desc").value=""


  modal.classList.remove("active");

  //   tasktitle.value=""
  //   taskdesc.value="" e
});
