import { Request, Response } from 'express';
import { errors } from '../utils/constants/errors';

const errorHandler = (err: any, req: Request, res: Response, next: any): void => {
    console.log('error handler')
    res.statusCode = (err.name === 'JsonSchemaValidation') ? 400 : res.statusCode;
    const statusCode: number = res.statusCode ? res.statusCode : 500;
    switch (statusCode) {
        case errors.VALIDATION_ERROR:
            res.json({
                title: 'validation failed',
                message: err.message
            });
        case errors.UNAUTHORIZED:
            res.json({
                title: 'unauthorized',
                message: err.message
            });
        case errors.FORBIDDEN:
            res.json({
                title: 'forbidden',
                message: err.message
            });
        case errors.NOT_FOUND:
            res.json({
                title: 'not found',
                message: err.message
            });
        case errors.SERVER_ERROR:
            res.json({
                title: 'internal server error',
                message: err.message
            });
        default:
            break;
    }
}

module.exports = errorHandler;