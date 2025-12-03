import { DatabaseConnection } from "../../../infra/database/PgPromiseAdapter";
import { Todo } from "../../entities/Todo";

class GetAllTodos {

  constructor(readonly connection: DatabaseConnection) { }

  async execute(): Promise<Todo[]> {
    const todos = await this.connection.query('SELECT * FROM todos', []);
    return todos;
  }

}

export { GetAllTodos }

