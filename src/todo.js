class ToDo {

    #title; 
    #description;
    #dueDate;
    #priority;
    #done;

    constructor(title, description, dueDate, priority, done) {
        this.#title = title;
        this.#description = description;
        this.#dueDate = dueDate,
        this.#priority = priority;
        this.#done = done;
    }

    set setDone(value) {
        this.#done = value;
    }

    get getParams() {
        return [this.#title, this.#description, this.#dueDate, this.#priority, this.#done];
    }
}

export { ToDo }