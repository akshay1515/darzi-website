import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';
import { ensureAuthorizedAdmin } from '../db/cms.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  adminRole?: string;
}

export const requireAdminAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Please sign in with Google to access the Admin Panel.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Missing sign-in token.' });
    return;
  }

  let decoded: DecodedIdToken;
  try {
    decoded = await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }

  const email = (decoded.email ?? '').trim().toLowerCase();
  if (!email) {
    res.status(403).json({ error: 'Your Google account does not include an email address.' });
    return;
  }

  try {
    const adminRow = await ensureAuthorizedAdmin({
      uid: decoded.uid,
      email,
      displayName: decoded.name ?? '',
      photoUrl: decoded.picture ?? '',
    });

    if (!adminRow) {
      res.status(403).json({
        error: `Access denied. ${email} is not listed as an authorized Darzi admin.`,
      });
      return;
    }

    req.user = decoded;
    req.adminRole = adminRow.role;
    next();
  } catch (error) {
    console.error('Failed to authorize admin user:', error);
    res.status(500).json({ error: 'Unable to verify admin access right now.' });
  }
};
