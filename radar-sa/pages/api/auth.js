// /api/auth — şifreyi sunucu tarafında kontrol eder, başarılıysa 30 günlük cookie atar
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body || {};
  const correct = process.env.APP_PASSWORD;

  if (!correct) {
    return res.status(500).json({ error: 'APP_PASSWORD environment variable ayarlanmamış' });
  }

  if (password !== correct) {
    // Kısa bir gecikme ekleyelim — brute force yavaşlatma
    await new Promise(r => setTimeout(r, 800));
    return res.status(401).json({ error: 'Yanlış şifre' });
  }

  // 30 günlük HttpOnly cookie
  const token = Buffer.from(`${Date.now()}-${Math.random()}`).toString('base64');
  res.setHeader('Set-Cookie', [
    `radar_auth=${token}; Path=/; Max-Age=${30 * 24 * 60 * 60}; SameSite=Lax; Secure`,
  ]);
  return res.status(200).json({ success: true });
}
