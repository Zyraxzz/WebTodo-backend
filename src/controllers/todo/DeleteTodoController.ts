import { Request, Response } from 'express';
import { DeleteTodoService } from '../../services/todo/DeleteTodoService';
import { z } from 'zod';

class DeleteTodoController {
    async handle(req: Request, res: Response) {
        const paramsSchema = z.object({
            id: z.uuid("Invalid ID") 
        });

        try {
            const { id } = paramsSchema.parse(req.params);

            const deleteTodoService = new DeleteTodoService();
            await deleteTodoService.execute({ 
                todo_id: id
            });

            return res.json({ message: 'Todo deleted successfully' });;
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

export { DeleteTodoController }
