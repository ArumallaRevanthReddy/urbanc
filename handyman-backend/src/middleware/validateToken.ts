import { Request, Response } from 'express';

const jwt = require('jsonwebtoken');

const validateToken = async (req: Request, res: Response, next: any): Promise<void> => {
    let token: string;
    const authHeader: string | undefined = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer')) {
        token = authHeader.split(" ")[1];
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err: any, decoded: any): void => {
            if (err) {
                res.status(401).json({ message: 'user unauthorized' });
                throw new Error("user unauthorized");
            }
            // req.user = decoded.user;
            next();
        });
    } else {
        res.status(401).json({ message: 'no auth header' });
    }
}

module.exports = validateToken;