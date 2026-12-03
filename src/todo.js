class ToDo {

    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate,
        this.priority = priority;
    }

    get getParams() {
        return [this.title, this.description, this.dueDate, this.priority]
    }
}

export { ToDo }