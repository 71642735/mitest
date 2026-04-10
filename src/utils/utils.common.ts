import { Request, Response } from 'express';

export const formatDate = async (date: Date): Promise<string> => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
};

export const stringToBoolean = (value?: string): boolean => {
  if (value === undefined) {
    return false;
  }

  const normalized = value.toLowerCase();

  if (normalized === 'true') {
    return true;
  }

  if (normalized === 'false') {
    return false;
  }

  throw new Error('Invalid input: expected "true" or "false"');
};

export const setCorsForRequest = (req: Request, res: Response): void => {
  const origin = req.headers.origin;
  if (!origin) {
    return;
  }

  const allowedOrigins = (process.env.FRONT_SERVER_PORT ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  if (!allowedOrigins.includes(origin)) {
    return;
  }

  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Expose-Headers', 'Content-Range, Accept-Ranges');
  res.setHeader('Vary', 'Origin');
};
