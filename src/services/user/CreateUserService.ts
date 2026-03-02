import { prismaClient } from '../../prisma';
import { hash } from 'bcryptjs'; 
import { UserAlreadyExists } from "../../controllers/errors/UserAlreadyExists";

interface UserRequest {
    username: string;
    email: string;
    password: string;
}

class CreateUserService {
    async execute({ username, email, password }: UserRequest) {
        if(!username) {
            throw new Error('User not found');   
        }

        if(!email) {
            throw new Error("Email Incorrect");
        }

        try {
            const userAlreadyExists = await prismaClient.user.findFirst({
                where: {
                    username: username,
                    email: email
                }, 
                select: {
                    id: true,
                    username: true,
                    email: true
                }
            });

            if(userAlreadyExists) {
                throw new UserAlreadyExists;
            }

            const passwordHash = await hash(password, 8);

            const user = await prismaClient.user.create({
                data: {
                    username: username,
                    email: email,
                    password: passwordHash,
                }
            });

            return user;
        } catch(err) {
            throw new Error("Error occurred while trying to create a new user");
        }
    }
}

export { CreateUserService };
