class Project {

    #name;
    #toDoList;

    constructor(name) {
        this.#name = name;
        this.#toDoList = [];
    }

    addToDo(toDo) {
        this.#toDoList.push(toDo);
    }

    removeToDo(toDoPosition) {
        this.#toDoList.splice(toDoPosition, 1);
    }

    get getToDoList() {
        return this.#toDoList
    }

    get getName() {
        return this.#name
    }
    
}

export { Project }