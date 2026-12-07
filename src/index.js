// src/index.js
import "./styles.css";
import "./todostyles.css";
import { generateProject } from "./generateProject.js";
import { ToDo } from "./todo.js";
import { Project } from "./project.js";
import odinImage from "./odin.jpg";


let projects = [];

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

    projects.push(new Project(newProjectForm.value))

    newProjectButton.addEventListener("click", () => {

        // Removing the background of the ToDo if already present
        if (body.querySelector(".to-do-background")) {
            body.removeChild(document.querySelector(".to-do-background"));
        }

        // Iterate over altready present buttons to color all to white, then color the active one in light green
        for(let i = 0; i < projectsDiv.children.length; i++) {
            projectsDiv.children[i].children[0].style.backgroundColor = "white";
        }
        
        newProjectButton.style.backgroundColor = "lightgreen";

        const toDoBackground = document.createElement("div");
        toDoBackground.classList.add("to-do-background");

        body.appendChild(toDoBackground);

        // Function to generate the content of a project
        generateProject(toDoBackground, projects, newProjectButton.innerText)

    });

    newProjectDelete.addEventListener("click", () => {
        newProjectContainer.remove();
        // Remove also the displayed to do if is the one active
        if (newProjectButton.style.backgroundColor === "lightgreen") {
            body.removeChild(document.querySelector(".to-do-background"));
        }

        // Remove the project from the old array when deleted
        const newProjects = []

        for(let i = 0; i < projects.length; i++) {
            if (projects[i].getName !== newProjectButton.innerText) {
                newProjects.push(projects[i]);
            }
        }

        projects = newProjects;
    });

    newProjectForm.value = "";
    document.querySelector(".new-project-form-bg").style.visibility = "hidden";
    
});