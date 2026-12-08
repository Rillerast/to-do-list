import { ToDo } from "./todo.js";

export function generateProject(toDoBackground, projects, projectName) {

    for (let i = 0; i < projects.length; i++) {
        if (projects[i].getName === projectName) {
            console.log("Project name is " + projectName);


        }
    }

    const newToDoButton = document.createElement("button");
    newToDoButton.classList.add("new-to-do-button");
    newToDoButton.innerText = "Create new to do";
    newToDoButton.style.backgroundColor = "orange";
    toDoBackground.appendChild(newToDoButton);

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
        `

        document.querySelector(".confirm-new-to-do").addEventListener("click", () => {

            const title = document.querySelector("#to-do-title");
            const description = document.querySelector("#to-do-description");
            const dueDate = document.querySelector("#to-do-due-date");
            const priority = document.querySelector("#to-do-priority");
            const done = document.querySelector("#to-do-done")


            for (let i = 0; i < projects.length; i++) {
                // Adding ToDo to the correct project

                
                if (projects[i].getName === projectName) {
                    projects[i].addToDo(new ToDo(title.value, description.value, dueDate.value, priority.value, done.checked));

                    if (toDoBackground.querySelector(".to-do-container")) {
                        toDoBackground.querySelector(".to-do-container").remove();
                    }

                    const toDoContainer = document.createElement("div");
                    toDoContainer.classList.add("to-do-container");
                    // Removing button then append again so it remains on bottom
                    newToDoButton.remove();
                    toDoBackground.appendChild(toDoContainer);
                    toDoBackground.appendChild(newToDoButton);
                    
                    let newToDoList = ``;

                    for(let j = 0; j < projects[i].getToDoList.length; j++) {
                        for (let k = 0; k < 5; k++)
                        newToDoList += `
                            <div>${projects[i].getToDoList[j].getParams[k]}</div>
                        `
                    }

                    toDoContainer.innerHTML = newToDoList;

                }
                
            }

            newToDoFormBackground.remove();



        });

        document.querySelector(".remove-to-do-form").addEventListener("click", () => {
            newToDoFormBackground.remove();
        });
    });
    
}