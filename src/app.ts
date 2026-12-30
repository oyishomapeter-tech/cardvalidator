import express, { type NextFunction, type Request, type Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import { validateCardController } from './controllers/card.controller';
import { validateCardInputMiddleware } from './middleware/validateCardInput';

export const app = express();

app.disable('x-powered-by');

// Slows down automated card testing
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
}));

// A card number request is tiny, so reject anything large
app.use(express.json({ limit: '1kb' }));

app.post('/validate-card', validateCardInputMiddleware, validateCardController);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Never send stack traces or parser details back to the client
app.use((err: { status?: number }, req: Request, res: Response, next: NextFunction) => {
  const status = err.status && err.status < 500 ? err.status : 500;
  res.status(status).json({ error: status === 500 ? 'Internal server error' : 'Invalid request' });
});
