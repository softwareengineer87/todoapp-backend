import { v4 as uuidv4 } from 'uuid';

class Todo {

  todoId: string;
  title: string;
  description: string;
  priority: string;
  completed: boolean;
  date: Date;

  constructor(
    todoId: string,
    title: string,
    description: string,
    priority: string,
    completed: boolean,
    date: Date
  ) {

    if (title === '') {
      throw new Error('O titulo é obrigratório.');
    }
    if (description === '') {
      throw new Error('A descrição é obrigratória.');
    }
    if (priority === '') {
      throw new Error('A prioridade é obrigratória.');
    }

    this.todoId = todoId;
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.completed = completed;
    this.date = date;
  }

  static create(
    title: string,
    description: string,
    priority: string,
    date: Date
  ) {
    const todoId = uuidv4();
    const completed = false;
    return new Todo(
      todoId,
      title,
      description,
      priority,
      completed,
      date
    );
  }

  completedTask() {
    this.completed = !this.completed;
  }

}

export { Todo }

export type Priority = {
  low: string;
  medium: string;
  high: string;
}
