import { prismaClient } from "../../prisma";

interface TodoRequest  {
    todo_id: string;
}

class DeleteTodoService {
    async execute({ todo_id }: TodoRequest) {
        try {
            const todoExists = await prismaClient.todo.findFirst({
                where: {
                    id: todo_id
                }
            });

            if(!todoExists) {
                throw new Error('Todo does not exists!');
            }

            const todo = await prismaClient.todo.delete({
                where: {
                    id: todo_id
                }
            });
            
            return todo;
        } catch(err) {
            if(err instanceof Error) {
                throw new Error(err.message);
            }

            throw new Error('An error occurred while deleting the todo');
        }
    }
}

export { DeleteTodoService }
