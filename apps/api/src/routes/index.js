import { Router } from 'express';
import healthCheck from './health-check.js';
import kellyAiRouter from './kelly-ai.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/kelly-ai', kellyAiRouter);

    return router;
};
