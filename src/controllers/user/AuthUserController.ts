import { Request, Response } from 'express';
import { z } from 'zod';
import { AuthUserService } from '../../services/user/AuthUserService';

class AuthUserController {
    async handle(req: Request, res: Response) {
        const bodySchema = z.object({
            email: z.email({ message: "Invalid Email" }),
            password: z.string().refine(val => val.length >= 8 && val.length <= 12, { message: "The password must be between 8 and 12 characters long" })
        });

        try {
            const data = bodySchema.parse(req.body);
            const authUserService = new AuthUserService();

            const user = await authUserService.execute({
                email: data.email,
                password: data.password
            });

            return res.status(200).json(user);
        } catch(err) {
            if(err instanceof z.ZodError) {
                return res.status(400).json({
                    err: "Bad Request"
                });
            }
            
            if(err instanceof Error) {
                return res.status(400).json({ err: err.message });
            }

            return res.status(500).json({ err: "Internal server error" });
        }
    }
}

export { AuthUserController }
