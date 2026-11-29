import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Retired endpoint — 410 Gone.
 *
 * This used to return six hard-coded reviews that were not real Google reviews
 * (removed 2026-11-29; brain 08 rule 1: never invent reviews). Nothing on the
 * site called it. Real reviews are baked into the prerendered pages from
 * src/data/googleReviews.generated.json and src/data/googleReviewsExport.ts,
 * so there is nothing for an API to serve. Do not add review data here.
 */
export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('X-Robots-Tag', 'noindex');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return res.status(410).json({
    error: 'Gone',
    message: 'This endpoint has been retired. Our reviews are on our Google Business Profile and at https://www.smartestgaragedoors.com/reviews/.',
  });
}
