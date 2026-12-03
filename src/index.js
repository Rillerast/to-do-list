// src/index.js
import "./styles.css";
import { ToDo } from "./todo.js";
import { Project } from "./project.js";
import odinImage from "./odin.jpg";

const createProject = document.querySelector(".create-project");

createProject.addEventListener("click", () => {
    const background = document.createElement("div");
    background.classList.add("new-project-form-bg")

    const formContainer = document.createElement("div");
    background.classList.add("new-project-form")

    document.querySelector("body").appendChild(background)
    background.appendChild(formContainer)
});