import { Router } from 'express';
import healthCheck from './health-check.js';
import kellyAiRouter from './kelly-ai.js';
import telegramWebhookRouter from './telegram-webhook.js';
import telegramSetupRouter from './telegram-setup.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/chat', kellyAiRouter);
    router.post('/telegram-webhook', telegramWebhookRouter);
    router.use('/telegram', telegramSetupRouter);

    return router;
};
