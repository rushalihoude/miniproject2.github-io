const taskInput = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const taskList = document.getElementById('taskList');
        let tasks = [];

        addBtn.addEventListener('click', () => {
            const taskText = taskInput.value.trim();
            if (taskText === "") {
                alert("Please enter a task!");
                return;
            }

            tasks.push(taskText);
            renderTasks();
            taskInput.value = "";
        });

        function renderTasks() {
            taskList.innerHTML = "";
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.textContent = task;

                const btnContainer = document.createElement('div');
                btnContainer.classList.add('btns');

                const editBtn = document.createElement('button');
                editBtn.textContent = "Edit";
                editBtn.classList.add('edit-btn');
                editBtn.addEventListener('click', () => editTask(index));

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = "Delete";
                deleteBtn.classList.add('delete-btn');
                deleteBtn.addEventListener('click', () => deleteTask(index));

                btnContainer.appendChild(editBtn);
                btnContainer.appendChild(deleteBtn);

                li.appendChild(btnContainer);
                taskList.appendChild(li);
            });

            console.log("Current Tasks:", tasks);
        }

        function editTask(index) {
            const newTask = prompt("Edit your task:", tasks[index]);
            if (newTask !== null && newTask.trim() !== "") {
                tasks[index] = newTask.trim();
                renderTasks();
            }
        }

        function deleteTask(index) {
            tasks.splice(index, 1);
            renderTasks();
        }