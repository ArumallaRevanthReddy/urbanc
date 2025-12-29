import { UserInfoService } from '@/services/userInfo.service';
import { logger } from '@/utils/logger';
import { Request, Response } from 'express';

const jwt = require('jsonwebtoken');

export const validateTokenMiddleware = async (req: Request, res: Response, next: any): Promise<void> => {
  let token: string;
  const authHeader: string | undefined = req.headers.authorization;
  UserInfoService.init(); /** clearing the data in UserInfoService */
  if (authHeader && authHeader.startsWith('Bearer')) {
    token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err: any, decoded: any): void => {
      if (err) {
        logger.error(`[${req.method}] ${req.path} >> StatusCode:: 400, Message:: ${err.message}`);
        res.status(401).json({ message: 'user unauthorized' });
      } else {
        UserInfoService.setUser(decoded.user);
        next();
      }
    });
  } else {
    logger.error(`[${req.method}] ${req.path} >> StatusCode:: 400, Message:: invalid auth header`);
    res.status(401).json({ message: 'no auth header' });
  }
};
