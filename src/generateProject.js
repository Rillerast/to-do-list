import { ToDo } from "./todo.js";

export function generateProject(toDoBackground, projects, projectName) {

    function generateToDo(newToDoButton, i) {

        if (toDoBackground.querySelector(".to-do-container")) {
            toDoBackground.querySelector(".to-do-container").remove();
        }

        const toDoContainer = document.createElement("div");
        toDoContainer.classList.add("to-do-container");

        // Removing button then append again so it remains on bottom
        newToDoButton.remove();
        toDoBackground.appendChild(toDoContainer);
        toDoBackground.appendChild(newToDoButton);

        for (let j = 0; j < projects[i].getToDoList.length; j++) {

            let newToDoList = ``;

            const singleToDoContainer = document.createElement("div");
            singleToDoContainer.classList.add("single-to-do-container");
            toDoContainer.appendChild(singleToDoContainer);

            for (let k = 0; k < 5; k++) {
                // Title
                if (k === 0) {
                    newToDoList += `
                        <div class="to-do-title">${projects[i].getToDoList[j].getParams[k]}</div>
                    `;
                // Description field
                } else if (k === 1) {
                    newToDoList += `
                        <div class="to-do-description">${projects[i].getToDoList[j].getParams[k]}</div>
                    `;
                // Checkbox for task done / not done
                } else if (k === 4) {
                    if (projects[i].getToDoList[j].getParams[k]) {
                        newToDoList += `
                            <div>
                                <input type="checkbox" id="to-do-list-done-${j}" checked></input>
                            </div>
                        `;

                    } else {
                        newToDoList += `
                            <div>
                                <input type="checkbox" id="to-do-list-done-${j}"></input>
                            </div>
                        `;
                    }
                    
                } else {
                    newToDoList += `
                        <div>${projects[i].getToDoList[j].getParams[k]}</div>
                    `;
                }
            }

            // Adding the button for deleting the to-do
            newToDoList += `
                <button class="to-do-delete-button to-do-delete-button-${j}">Delete</div>
            `;

            singleToDoContainer.innerHTML = newToDoList;

            // Change completed status of a to-do
            document.querySelector(`#to-do-list-done-${j}`).addEventListener("click", () => {
                projects[i].getToDoList[j].setDone = projects[i].getToDoList[j].getParams[4] ? false : true;

                // Changing status in localstorage
                const newSavedToDo = {title : projects[i].getToDoList[j].getParams[0], description : projects[i].getToDoList[j].getParams[1],
                    dueDate : projects[i].getToDoList[j].getParams[2], priority : projects[i].getToDoList[j].getParams[3],
                    done : projects[i].getToDoList[j].getParams[4] ? true : false};
                
                const newSavedProject = JSON.parse(localStorage.getItem(`project-${projectName}`));
                newSavedProject[j] = newSavedToDo;

                localStorage.setItem(`project-${projectName}`, JSON.stringify(newSavedProject))
            });

            // Delete a to-do button
            document.querySelector(`.to-do-delete-button-${j}`).addEventListener("click", () => {
                // Removing from localstorage
                const savedProject = JSON.parse(localStorage.getItem(`project-${projectName}`));
                savedProject.splice(i, 1);
                localStorage.setItem(`project-${projectName}`, JSON.stringify(savedProject));

                projects[i].removeToDo(j);
                newToDoButton.remove();

                generateProject(toDoBackground, projects, projectName);
            });
        }

    }

    const newToDoButton = document.createElement("button");
    newToDoButton.classList.add("new-to-do-button");
    newToDoButton.innerText = "Create new to do";
    newToDoButton.style.backgroundColor = "orange";
    toDoBackground.appendChild(newToDoButton);

    // Generating the to do-s in the project when selected
    for (let i = 0; i < projects.length; i++) {
        if (projects[i].getName === projectName) {

            // Empty array is truthy in Javascript so i have to check for array[0] for obtain a false value if it is undefined

            if (localStorage.getItem(`project-${projectName}`) && !projects[i].getToDoList[0]) {
                JSON.parse(localStorage.getItem(`project-${projectName}`)).forEach(todo => {
                    projects[i].addToDo(new ToDo(todo.title, todo.description, todo.dueDate, todo.priority, todo.done));
                });
            }

            generateToDo(newToDoButton, i);

        }
    }

    newToDoButton.addEventListener("click", () => {

        const body = document.querySelector("body");

        const newToDoFormBackground = document.createElement("div");
        newToDoFormBackground.classList.add("new-to-do-form-background");
        body.appendChild(newToDoFormBackground);

        newToDoFormBackground.innerHTML = `
            <div class="new-to-do-form-container">
                <form action="" method="post" id="new-project-to-do">
                    <label for="to-do-title">To-do title:</label>
                    <input type="text" id="to-do-title" name="to-do-title" required>
                    <label for="to-do-description">Description:</label>
                    <input type="text" id="to-do-description" name="to-do-description" required>
                    <label for="to-do-due-date">Due date:</label>
                    <input type="text" id="to-do-due-date" name="to-do-due-date" required>
                    <label for="to-do-priority">Priority:</label>
                    <input type="text" id="to-do-priority" name="to-do-priority" required>
                    <div>
                        <label for="to-do-done">Done?</label>
                        <input type="checkbox" id="to-do-done" name="to-do-done">
                    </div>
                </form>
                <button class="confirm-new-to-do">Create to-do</button>
                <button type="reset" form="new-project-to-do">Reset</button>
                <button class="remove-to-do-form">Cancel</button>
            </div>
        `;

        document.querySelector(".confirm-new-to-do").addEventListener("click", () => {

            const title = document.querySelector("#to-do-title");
            const description = document.querySelector("#to-do-description");
            const dueDate = document.querySelector("#to-do-due-date");
            const priority = document.querySelector("#to-do-priority");
            const done = document.querySelector("#to-do-done")


            for (let i = 0; i < projects.length; i++) {

                // Adding ToDo to the right project
                
                if (projects[i].getName === projectName) {

                    // If there are no to do list for a project, try to load it if it exists

                    if (localStorage.getItem(`project-${projectName}`) && !projects[i].getToDoList[0]) {
                        JSON.parse(localStorage.getItem(`project-${projectName}`)).forEach(todo => {
                            projects[i].addToDo(new ToDo(todo.title, todo.description, todo.dueDate, todo.priority, todo.done));
                        });
                    }

                    // Create new to do, appending it to the last with the method of the class, then saving the new project's to-do list to local storage

                    projects[i].addToDo(new ToDo(title.value, description.value, dueDate.value, priority.value, done.checked));

                    let projectToDos = [];

                    projects[i].getToDoList.forEach((todo) => {
                        projectToDos.push({title : todo.getParams[0], description : todo.getParams[1], dueDate : todo.getParams[2], priority : todo.getParams[3], done : todo.getParams[4]})
                    });

                    localStorage.setItem(`project-${projectName}`, JSON.stringify(projectToDos));

                    generateToDo(newToDoButton, i)

                }
                
            }

            newToDoFormBackground.remove();

        });

        document.querySelector(".remove-to-do-form").addEventListener("click", () => {
            newToDoFormBackground.remove();
        });
    });
    
}