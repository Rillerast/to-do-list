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
                <button class="confirm-to-do">Create to-do</button>
                <button type="reset" form="new-project-to-do">Reset</button>
                <button class="remove-to-do-form">Cancel</button>
            </div>
        `

        document.querySelector(".remove-to-do-form").addEventListener("click", () => {
            newToDoFormBackground.remove();
        });
    });
    
}