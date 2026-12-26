// src/index.js
import "./styles.css";
import "./todostyles.css";
import { generateProject } from "./generateProject.js";
import { Project } from "./project.js";


function addProjectButtonListeners(projectsDiv, newProjectContainer, newProjectButton, newProjectDelete) {

    const body = document.querySelector("body");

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

        // Remove also the displayed to do if is the one active
        if (newProjectButton.style.backgroundColor === "lightgreen") {
            body.removeChild(document.querySelector(".to-do-background"));
        }

        // Remove the project from the old array when deleted

        for(let i = 0; i < projects.length; i++) {
            if (projects[i].getName === newProjectButton.innerText) {
                // Remove from i element 1 element, modifying the array in-place
                projects.splice(i, 1);

                localStorage.setItem(`project-${newProjectButton.innerText}`, "");

                // Removing the project from localstorage
                const storedProjects = JSON.parse(localStorage.getItem("projects"));
                storedProjects.splice(i,1);
                localStorage.setItem("projects", JSON.stringify(storedProjects));
                // Forcing break, for now i allow projects with the same name so they are not removed all together
                i = projects.length;
            }
        }

        newProjectContainer.remove();

    });
    
}

// localStorage.clear();

let projects = [];

if (localStorage.getItem("projects")) {

    JSON.parse(localStorage.getItem("projects")).forEach((project) => {
        projects.push(new Project(project.name));
    });

    // Looping inside projects and create the buttons
    projects.forEach((project) => {
        
        const projectsDiv = document.querySelector(".projects");

        const newProjectContainer = document.createElement("div");
        const newProjectButton = document.createElement("button");
        const newProjectDelete = document.createElement("button");

        projectsDiv.appendChild(newProjectContainer);
        newProjectContainer.appendChild(newProjectButton);
        newProjectContainer.appendChild(newProjectDelete);
        newProjectButton.innerText = project.getName;
        newProjectDelete.innerText = "X";

        addProjectButtonListeners(projectsDiv, newProjectContainer, newProjectButton, newProjectDelete);

    });

}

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

    const newProjectForm = document.querySelector("#project-name");
    
    // Maximum of 5 projects allowed
    if (projects.length < 5) {
        const projectsDiv = document.querySelector(".projects");
    
        const newProjectContainer = document.createElement("div");
        const newProjectButton = document.createElement("button");
        const newProjectDelete = document.createElement("button");
    
        projectsDiv.appendChild(newProjectContainer);
        newProjectContainer.appendChild(newProjectButton);
        newProjectContainer.appendChild(newProjectDelete);
    
        newProjectButton.innerText = newProjectForm.value;
        newProjectDelete.innerText = "X";
    
        projects.push(new Project(newProjectForm.value));
    
        // Stringify and insert in localStorage here
        let storedProjects = []
    
        projects.forEach((project) => {
            storedProjects.push({name : project.getName})
        });
    
        localStorage.setItem("projects", JSON.stringify(storedProjects));
    
        addProjectButtonListeners(projectsDiv, newProjectContainer, newProjectButton, newProjectDelete);
    }
    
    newProjectForm.value = "";
    document.querySelector(".new-project-form-bg").style.visibility = "hidden";
    
});
