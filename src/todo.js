class ToDo {

    constructor(title, description, dueDate, priority, done) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate,
        this.priority = priority;
        this.done = done;
    }

    get getParams() {
        return [this.title, this.description, this.dueDate, this.priority, this.done];
    }
}

export { ToDo }