import { boolean } from "zod";
import { prismaClient } from "../../prisma";

interface TodoRequest {
    todo_id: string;
    user_id: string;
    title: string;
    description: string;
    resolved: boolean;
}

class UpdateTodoService {
    async execute({ todo_id, user_id, title, description, resolved }: TodoRequest) {
        try {
            const todoExists = await prismaClient.todo.findFirst({
                where: {
                    id: todo_id
                }
            });

            if(!todoExists) {
                throw new Error("Todo does not exists");
            }

            const todo = await prismaClient.todo.update({
                where: {
                    id: todo_id
                }, 
                data: {
                    title: title,
                    description: description,
                    resolved: resolved,
                    user: {
                        connect: {
                            id: user_id
                        }
                    }
                }
            })

            return todo;
        } catch(err) {
            if(err instanceof Error) {
                throw new Error(err.message);
            }

            throw new Error('An error occurred while updating the todo');
        }
    }
}

export { UpdateTodoService }
