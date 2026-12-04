class Project {

    #name
    #toDoList

    constructor(name, toDo) {
        this.#name = name
        this.#toDoList = [toDo];
    }

    addToDo(toDo) {
        this.#toDoList.push(toDo);
    }

    get getToDoList() {
        return this.#toDoList
    }

    get name() {
        return this.#name
    }
}

export { Project }