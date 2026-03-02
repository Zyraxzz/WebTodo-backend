import { prismaClient } from "../../prisma";
import { compare } from "bcryptjs";
import { sign } from 'jsonwebtoken';

interface UserRequest {
    email: string;
    password: string;
}

class AuthUserService {
    async execute({ email, password }: UserRequest) {
        if(!email) {
            throw new Error("Email is required");
        }

        try {
            const user = await prismaClient.user.findFirst({
                where: {
                    email: email
                }
            });

            if(!user) {
                throw new Error("Email or password incorrect");
            }

            const passwordMatch = await compare(password, user.password);

            if(!passwordMatch) {
                throw new Error("Email or password incorrect");
            }

            const token = sign({
                username: user.username,
                email: user.email,
            }, process.env.JWT_SECRET, {
                subject: user.id,
                expiresIn: '30d'
            });

            return {
                id: user.id,
                username: user.username,
                email: user.email,
                token: token,
            };
        } catch(err) {
            throw new Error("An error occurred while trying to authenticate the user");
        }
    }
}

export { AuthUserService }
