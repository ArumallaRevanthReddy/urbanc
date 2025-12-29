import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export class AuthController {
    private static prisma: PrismaClient = new PrismaClient();
    private static jwt = require('jsonwebtoken');

    public async login(req: Request, res: Response): Promise<void> {
        const password: string = req.body.password;
        const email: string = req.body.email;
        const user = await AuthController.prisma.auth_user.findFirst({
            where: { email }
        })
        if (user && password === user.pwd) {
            const accessToken = AuthController.jwt.sign({
                user: {
                    email: user.email,
                    isSuperUser: user.role === "business owner" ? true : false
                }
            }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '30m' });

            res.status(200).json({ accessToken });
        } else {
            res.status(401);
            throw new Error("email and password are not valid");
        }
    }

    public async register(req: Request, res: Response): Promise<void> {
        const pwd: string = req.body.password;
        const email: string = req.body.email;
        const licenseKey: string = req.body.licenseKey;
        const role: string = req.body.role;

        if (!email || !pwd) {
            res.status(400);
            throw new Error("email or password field are not proper");
        }
        const userAvailable = await AuthController.prisma.auth_user.findFirst({
            where: { email }
        });
        if (userAvailable) {
            res.status(400);
            throw new Error("user already exists");
        }
        await AuthController.prisma.auth_user.create({
            data: {
                email,
                pwd,
                role
            }
        });

        res.status(200).json({ message: 'user registered succesfully' });
    }
}