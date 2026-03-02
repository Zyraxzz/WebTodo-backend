import { Request, Response } from 'express';
import z from 'zod';
import { CreateUserService } from '../../services/user/CreateUserService';

class CreateUserController {
    async handle(req: Request, res: Response) {
        const bodySchema = z.object({
            username: z.string().min(3, { message: "Username" }),
            email: z.email({ message: "Invalid Email" }),
            password: z.string().min(8, { message: "Password must have at least 8 characters" })
        });

        try {
            const data = bodySchema.parse(req.body);
            const createUserService = new CreateUserService();
            
            const user = await createUserService.execute({
                username: data.username,
                email: data.email,
                password: data.password
            });

            return res.status(201).json(user);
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

export { CreateUserController };
