import { Request, Response } from 'express';
import z from 'zod';
import { CreateTodoService } from '../../services/todo/CreateTodoService'

class CreateTodoController {
    async handle(req: Request, res: Response) {
            const bodySchema = z.object({
            title: z.string().min(5, { message: "Title invalid" }),
            description: z.string().max(100, { message: "Description over 100 characters" })
        });

        try {
            const user_id  = req.user_id;
            const data = bodySchema.parse(req.body);
            const createTodoService = new CreateTodoService();

            const todo = await createTodoService.execute({
                title: data.title,
                description: data.description,
                user_id: user_id
            });

            return res.status(201).json(todo);
        } catch(err) {
            if(err instanceof z.ZodError) {
                return res.status(400).json({
                    errors: err.issues.map(issue => ({
                        path: issue.path.join('.'),
                        message: issue.message
                    }))
                });
            }

            if(err instanceof Error) {
                return res.status(400).json({
                    err: err.message
                });
            }

            return res.status(500).json({ err: "Internal server error" }); 
        }
    }
}

export { CreateTodoController }
