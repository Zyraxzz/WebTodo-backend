import { prismaClient } from "../../prisma";

class ListTodoService {
    async execute() {
        try {
            const todo = await prismaClient.todo.findMany({
                orderBy: {
                    createdAt: 'desc'
                }
            });
            return todo;   
        } catch(err) {
            if(err instanceof Error) {
                throw new Error(err.message);
            }

            throw new Error('An error occurred while fetching the todo');
        }
    }
}

export { ListTodoService }