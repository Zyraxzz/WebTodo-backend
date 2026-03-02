import { prismaClient } from '../../prisma';

interface TodoRequest {
    title: string;
    description: string;
    user_id: string;
}

class CreateTodoService {
    async execute({ title, description, user_id }: TodoRequest) {
        if(!title) {
            throw new Error("Title is required");
        }

        try {
            const todo = await prismaClient.todo.create({
                data: {
                    title: title,
                    description: description,
                    user: {
                        connect: {
                            id: user_id
                        }
                    }
                }
            });

            return todo;
        } catch(err) {
            throw new Error("Error occurred while trying to create a new todo");
        }
    }
}

export { CreateTodoService }
