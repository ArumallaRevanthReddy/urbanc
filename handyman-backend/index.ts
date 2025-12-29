import { Request, Response, Express, Router } from 'express';

const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();
const app: Express = express();
const port: number = Number(process.env.PORT) || 8000;
const errorHandler = require('./src/middleware/errorHandler');
const authRouter: Router = require('./src/routes/auth.route');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/', (req: Request, res: Response): void => {
  res.send('Express + TypeScript Server');
});

app.use('/', authRouter);

app.use(errorHandler);

app.listen(port, (): void => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});