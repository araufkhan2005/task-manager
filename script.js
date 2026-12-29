let tasks = [];
let editingId = null;

function loadTasks() {
  let savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
  } else {
    tasks = [];
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  let total = tasks.length;
  let high = 0;
  let medium = 0;
  let low = 0;

  tasks.forEach((task) => {
    if (task.priority === "high") {
      high++;
    } else if (task.priority === "medium") {
      medium++;
    } else if (task.priority === "low") {
      low++;
    }
  });

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statHigh").textContent = high;
  document.getElementById("statMedium").textContent = medium;
  document.getElementById("statLow").textContent = low;
}

function clearForm() {
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDueDate").value = "";
  document.getElementById("taskPriority").value = "medium";
  document.getElementById("taskDescription").value = "";
  document.getElementById("editTaskId").value = "";

  editingId = null;

  document.getElementById("formHeading").textContent = "Add New Task";
  document.getElementById("submitBtn").textContent = "Add Task";
  document.getElementById("cancelEditBtn").style.display = "none";
}

function addTask(event) {
  event.preventDefault();

  let title = document.getElementById("taskTitle").value.trim();
  let dueDate = document.getElementById("taskDueDate").value;
  let priority = document.getElementById("taskPriority").value;
  let description = document.getElementById("taskDescription").value.trim();

  if (title === "" || dueDate === "") {
    alert("Please enter both Task Title and Due Date!");
    return;
  }

  if (editingId !== null) {
    tasks.forEach((task) => {
      if (task.id === editingId) {
        task.title = title;
        task.dueDate = dueDate;
        task.priority = priority;
        task.description = description;
      }
    });
  } else {
    let newTask = {
      id: Date.now(),
      title: title,
      description: description,
      dueDate: dueDate,
      priority: priority
    };

    tasks.push(newTask);
  }

  saveTasks();
  clearForm();
  displayTasks();
}

function displayTasks() {
  updateStats();

  let searchText = document.getElementById("searchInput").value.toLowerCase();
  let selectedPriority = document.getElementById("priorityFilter").value;
  let taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  let filteredTasks = [];

  tasks.forEach((task) => {
    let matchPriority =
      selectedPriority === "all" || task.priority === selectedPriority;

    let matchSearch =
      task.title.toLowerCase().includes(searchText) ||
      task.description.toLowerCase().includes(searchText);

    if (matchPriority && matchSearch) {
      filteredTasks.push(task);
    }
  });

  if (filteredTasks.length === 0) {
    let emptyDiv = document.createElement("div");
    emptyDiv.className = "empty-state";
    emptyDiv.textContent = "No tasks found.";
    taskList.appendChild(emptyDiv);
    return;
  }

  filteredTasks.forEach((task) => {
    let taskItem = document.createElement("div");
    taskItem.className = "task-item priority-" + task.priority;

    let contentDiv = document.createElement("div");
    contentDiv.className = "task-content";

    let headerDiv = document.createElement("div");
    headerDiv.className = "task-header";

    let titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.textContent = task.title;

    let badgeSpan = document.createElement("span");
    badgeSpan.className = "badge badge-" + task.priority;
    badgeSpan.textContent = task.priority;

    headerDiv.appendChild(titleSpan);
    headerDiv.appendChild(badgeSpan);

    let descPara = document.createElement("p");
    descPara.className = "task-desc";
    descPara.textContent = task.description;

    let metaDiv = document.createElement("div");
    metaDiv.className = "task-meta";
    metaDiv.textContent = "Due Date: " + task.dueDate;

    contentDiv.appendChild(headerDiv);
    contentDiv.appendChild(descPara);
    contentDiv.appendChild(metaDiv);

    let actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    let editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn-edit";
    editButton.textContent = "Edit";
    editButton.onclick = function () {
      editTask(task.id);
    };

    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-delete";
    deleteButton.textContent = "Delete";
    deleteButton.onclick = function () {
      deleteTask(task.id);
    };

    actionsDiv.appendChild(editButton);
    actionsDiv.appendChild(deleteButton);

    taskItem.appendChild(contentDiv);
    taskItem.appendChild(actionsDiv);

    taskList.appendChild(taskItem);
  });
}

function editTask(id) {
  tasks.forEach((task) => {
    if (task.id === id) {
      editingId = task.id;

      document.getElementById("editTaskId").value = task.id;
      document.getElementById("taskTitle").value = task.title;
      document.getElementById("taskDueDate").value = task.dueDate;
      document.getElementById("taskPriority").value = task.priority;
      document.getElementById("taskDescription").value = task.description;

      document.getElementById("formHeading").textContent = "Edit Task";
      document.getElementById("submitBtn").textContent = "Update Task";
      document.getElementById("cancelEditBtn").style.display = "inline-block";
    }
  });
}

function deleteTask(id) {
  let updatedTasks = [];

  tasks.forEach((task) => {
    if (task.id !== id) {
      updatedTasks.push(task);
    }
  });

  tasks = updatedTasks;

  if (editingId === id) {
    clearForm();
  }

  saveTasks();
  displayTasks();
}

document.getElementById("taskForm").onsubmit = addTask;

document.getElementById("cancelEditBtn").onclick = function () {
  clearForm();
};

document.getElementById("searchInput").oninput = function () {
  displayTasks();
};

document.getElementById("priorityFilter").onchange = function () {
  displayTasks();
};

loadTasks();
displayTasks();      