import { Request, Response } from 'express';
import { ListTodoService } from '../../services/todo/ListTodoService';
import { z } from 'zod';

class ListTodoController {
    async handle(req: Request, res: Response) {
        try {
            const listTodoService = new ListTodoService();
            const todo = await listTodoService.execute();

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

export { ListTodoController }
