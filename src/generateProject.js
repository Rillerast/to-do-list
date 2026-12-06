export function generateProject(toDoBackground, projects, projectName) {



    const newToDoButton = document.createElement("button");
    newToDoButton.classList.add("new-to-do");
    newToDoButton.innerText = "Create new to do";
    newToDoButton.style.backgroundColor = "orange";
    toDoBackground.appendChild(newToDoButton);
}