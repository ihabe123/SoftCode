import crypto from 'crypto'

export function generateKey(userId: string): string {
    const key = `${userId}:${Date.now()}${Math.random()}`;

    const hash = crypto.createHash('sha256').update(key).digest('hex')
    return hash.slice(0, 16).toUpperCase();
}