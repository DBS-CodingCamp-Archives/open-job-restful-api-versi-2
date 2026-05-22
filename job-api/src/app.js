import cors from 'cors';
import express from 'express';
import router from './routes/route.js';
import { errorHandler } from './errors/error-handler.js';

const app = express();

app.use(
  cors({
    origin: '*',
  }),
);
app.use(express.json());
app.use('/uploads', express.static('src/uploads'));
app.use('/', router);
app.use(errorHandler);

export default app;
