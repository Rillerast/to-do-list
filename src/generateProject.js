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

        const newToDoForm = document.createElement("div");
        newToDoForm.classList.add("new-to-do-form");
        body.appendChild(newToDoForm);
    });
}