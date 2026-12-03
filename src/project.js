class Project {

    constructor(toDo) {
        this.toDoList = [toDo];
    }

    addToDo(toDo) {
        this.toDoList.push(toDo);
    }

    get getToDoList() {
        return this.toDoList
    }
}

export { Project }