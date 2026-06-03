// /api/kv — basit key/value veritabanı arayüzü (Vercel KV kullanır)
import { kv } from '@vercel/kv';

function isAuthed(req) {
  const cookie = req.headers.cookie || '';
  return cookie.split('; ').some(c => c.startsWith('radar_auth='));
}

export default async function handler(req, res) {
  if (!isAuthed(req)) {
    return res.status(401).json({ error: 'Yetkisiz' });
  }

  const { action, key, value } = req.method === 'POST'
    ? req.body || {}
    : { action: req.query.action, key: req.query.key };

  try {
    if (action === 'get') {
      const data = await kv.get(key);
      return res.status(200).json({ value: data });
    }
    if (action === 'set') {
      await kv.set(key, value);
      return res.status(200).json({ ok: true });
    }
    if (action === 'del') {
      await kv.del(key);
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: 'Geçersiz action' });
  } catch (e) {
    console.error('KV error:', e);
    return res.status(500).json({ error: e.message });
  }
}
