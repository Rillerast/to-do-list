class Project {

    #name
    #toDoList

    constructor(name) {
        this.#name = name
        this.#toDoList = [];
    }

    addToDo(toDo) {
        this.#toDoList.push(toDo);
    }

    removeToDo(toDo) {
        
    }

    get getToDoList() {
        return this.#toDoList
    }

    get getName() {
        return this.#name
    }
}

export { Project }