// src/index.js
import "./styles.css";
import { ToDo } from "./todo.js";
import { Project } from "./project.js";
import odinImage from "./odin.jpg";

const createProject = document.querySelector(".create-project");

createProject.addEventListener("click", () => {
    document.querySelector(".new-project-form-bg").style.visibility = "visible";
});

const cancelProject = document.querySelector(".remove-form");

cancelProject.addEventListener("click", () => {
    document.querySelector(".new-project-form-bg").style.visibility = "hidden";
    document.querySelector("#project-name").value = "";
});

const confirmProject = document.querySelector(".confirm-project");

confirmProject.addEventListener("click", () => {

    const body = document.querySelector("body");

    const newProjectForm = document.querySelector("#project-name");
    const projectsDiv = document.querySelector(".projects");

    const newProjectContainer = document.createElement("div");
    const newProjectButton = document.createElement("button");
    const newProjectDelete = document.createElement("button");

    projectsDiv.appendChild(newProjectContainer);
    newProjectContainer.appendChild(newProjectButton);
    newProjectContainer.appendChild(newProjectDelete);

    newProjectButton.innerText = newProjectForm.value;
    newProjectDelete.innerText = "X";

    newProjectButton.addEventListener("click", () => {

        // Removing the background of the ToDo if already present
        if (body.querySelector(".to-do-background")) {
            body.removeChild(document.querySelector(".to-do-background"));
        }

        const toDoBackground = document.createElement("div");
        toDoBackground.classList.add("to-do-background");

        body.append(toDoBackground);

        newProjectButton.style.backgroundColor = "lightgreen";

        // Iterate over altready present buttons to color only the active one. in progress
        for(let i = 0; i < projectsDiv.children.length; i++) {
            console.log(projectsDiv.children[i].children)
        }

    });

    newProjectDelete.addEventListener("click", () => {
        newProjectContainer.remove();
    });

    newProjectForm.value = "";
    document.querySelector(".new-project-form-bg").style.visibility = "hidden";
    
});