import { VercelRequest, VercelResponse } from '@vercel/node';
import { validateSAIDNumber } from 'south-africa-utils';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Support both query param and POST body
  const id = (req.query.id as string) ?? req.body?.id;

  if (!id) {
    return res.status(400).json({
      valid: false,
      error: 'Please provide an SA ID number as ?id= or in the request body',
      example: '/api/validate?id=9002285800088',
    });
  }

  const result = validateSAIDNumber(id);

  if (result.valid) {
    return res.status(200).json(result);
  }

  return res.status(400).json(result);
}
