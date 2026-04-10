import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUI from 'swagger-ui-express';
import { logInfo } from '../utils/utils.logger';
import { swaggerDocument } from '../../swaggerOptions';

const noCache = (_req: Request, res: Response, next: NextFunction) => {
  res.set('Cache-Control', 'no-store');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
};

class Server {
  private readonly app: Application;
  private readonly port: string;

  constructor() {
    this.app = express();

    const allowedOrigins = (process.env.FRONT_SERVER_PORT ?? '').split(',').map((o) => o.trim());

    this.app.use(
      cors({
        origin: allowedOrigins,
        credentials: true,
      })
    );

    this.port = process.env.SERVER_PORT ?? '3000';

    this.app.disable('X-Powered-By');

    this.middlewares();
    this.routes();

    if (process.env.NODE_ENV !== 'test') {
      this.app.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));
    }

    logInfo.info('Server initialized');
  }

  middlewares() {
    this.app.use(express.json());

    if (process.env.NODE_ENV !== 'test') {
      this.app.use(morgan('dev'));
    }

    this.app.use(noCache);
    this.app.set('etag', false);
    this.app.use(helmet());
  }

  routes() {
    this.app.get('/health', (_req: Request, res: Response) => {
      res.status(200).json({ ok: true });
    });
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log('Server running on port:' + this.port);
      logInfo.info('Server running on port:' + this.port);
    });
  }

  getApp(): Application {
    return this.app;
  }
}

export default Server;
