import { NextFunction, Request, Response } from 'express';
import { verify } from 'jsonwebtoken';

interface TokenPayload {
    sub: string;
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json({ error: "Token missing" });
    }

    const token = authHeader.split(' ')[1];
 
    try {
        const { sub } = verify(token, process.env.JWT_SECRET) as TokenPayload;
        req.user_id = sub;
        
        return next();
    } catch(err) {
        return res.status(401).json({ error: "Invalid token" });
    }
}