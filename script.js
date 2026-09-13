const inputTag = document.getElementById("input");
const addBtnTag = document.getElementById("btn");
const taskContainer = document.querySelector(".taskContainer");

// Get tasks from Local Storage
let taskArray = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks when page opens
createTaskAndAddtoUI();

// Add Task Function
function taskAdder() {
  const taskText = inputTag.value.trim();

  // Check if task is empty
  if (taskText.length === 0) {
    alert("Task is Empty");
    return;
  }

  // Create Task Object
  let taskObj = {
    task: taskText,
    id: Date.now(),
  };

  // Add task to array
  taskArray.push(taskObj);

  // Save to Local Storage
  updateLocalStorage();

  // Update UI
  createTaskAndAddtoUI();

  // Clear input
  inputTag.value = "";
}

// Add Button Event
addBtnTag.addEventListener("click", taskAdder);

// Enter Key Event
inputTag.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    taskAdder();
  }
});

// Create and Display Tasks
function createTaskAndAddtoUI() {
  // Clear previous UI
  taskContainer.innerHTML = "";

  // Loop through all tasks
  taskArray.forEach(function (taskObj) {
    const { id, task } = taskObj;

    // Create task div
    const taskEle = document.createElement("div");

    taskEle.classList.add("task");

    taskEle.innerHTML = `
      <p id="taskText">${task}</p>

      <div class="taskOptions">

        <!-- Edit Icon -->
        <svg
          class="edit"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
        >
          <path
            d="M12.8995 6.85453L17.1421 11.0972L7.24264 20.9967H3V16.754L12.8995 6.85453ZM14.3137 5.44032L16.435 3.319C16.8256 2.92848 17.4587 2.92848 17.8492 3.319L20.6777 6.14743C21.0682 6.53795 21.0682 7.17112 20.6777 7.56164L18.5563 9.68296L14.3137 5.44032Z"
          ></path>
        </svg>

        <!-- Delete Icon -->
        <svg
          class="delete"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
        >
          <path
            d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z"
          ></path>
        </svg>

      </div>
    `;

    // Select elements inside current task
    const deleteIcon = taskEle.querySelector(".delete");
    const editIcon = taskEle.querySelector(".edit");
    const taskTextEle = taskEle.querySelector("#taskText");

    let isEditMode = false;

    // DELETE TASK
    deleteIcon.addEventListener("click", function () {
      // Remove task from array
      taskArray = taskArray.filter(function (currentTask) {
        return currentTask.id !== id;
      });

      // Update Local Storage
      updateLocalStorage();

      // Update UI
      createTaskAndAddtoUI();
    });

    // EDIT TASK
    editIcon.addEventListener("click", function () {
      if (isEditMode === false) {
        // Enable editing
        taskTextEle.setAttribute("contenteditable", "true");

        // Focus on text
        taskTextEle.focus();

        // Change icon color
        editIcon.setAttribute("fill", "red");

        isEditMode = true;
      } else {
        // Get edited text
        const updatedTask = taskTextEle.innerText.trim();

        // Prevent empty task
        if (updatedTask.length === 0) {
          alert("Task cannot be empty");
          return;
        }

        // Update task object
        taskObj.task = updatedTask;

        // Disable editing
        taskTextEle.setAttribute("contenteditable", "false");

        // Change icon color back
        editIcon.setAttribute("fill", "currentColor");

        // Save changes
        updateLocalStorage();

        isEditMode = false;
      }
    });

    // Add task to UI
    taskContainer.appendChild(taskEle);
  });
}

// Save Task Array to Local Storage
function updateLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(taskArray));
}