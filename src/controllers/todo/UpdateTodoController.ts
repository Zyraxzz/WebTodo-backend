import { Request, Response } from 'express';
import { UpdateTodoService } from '../../services/todo/UpdateTodoService';
import { z } from 'zod';

class UpdateTodoController {
    async handle(req: Request, res: Response) {
        const paramsSchema = z.object({
            id: z.uuid("Invalid ID"),
        });

        const bodySchema = z.object({
            title: z.string().min(5, { message: "Title invalid" }),
            description: z.string().max(100, { message: "Description over 100 characters" }),
            resolved: z.boolean()
        });

        try {
            const user_id  = req.user_id;
            const { id } = paramsSchema.parse(req.params);
            const data = bodySchema.parse(req.body);

            const updateTodoService = new UpdateTodoService();
            const todo = await updateTodoService.execute({ 
                todo_id: id,
                user_id: user_id,
                title: data.title,
                description: data.description,
                resolved: data.resolved
            });

            return res.status(200).json(todo);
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
                return res.status(400).json({ error: err.message });
            }

            return res.status(500).json({ error: "Internal server error" });
        }
    }
}

export { UpdateTodoController }
