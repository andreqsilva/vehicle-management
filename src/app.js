import express from 'express';
import cors  from 'cors';
import routes from './routes/index.js';
import ErrorMiddleware from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes);

app.use(ErrorMiddleware.notFound);
app.use(ErrorMiddleware.handleError);

export default app;