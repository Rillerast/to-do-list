// src/index.js
import "./styles.css";
import { ToDo } from "./todo.js";
import { Project } from "./project.js";
import odinImage from "./odin.jpg";

const createProject = document.querySelector(".create-project");

createProject.addEventListener("click", () => {

    document.querySelector(".new-project-form-bg").style.visibility = "visible";
    
});

const cancelProject = document.querySelector(".remove-form")

cancelProject.addEventListener("click", () => {
    document.querySelector(".new-project-form-bg").style.visibility = "hidden";
});