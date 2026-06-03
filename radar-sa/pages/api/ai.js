// /api/ai — Anthropic Claude API'nin arayüzünü taklit eden Gemini proxy
// Frontend Anthropic formatında istek yapıyor (Claude artifact kodu değişmeden çalışsın diye)
// Biz arka planda Gemini'ye çeviriyoruz

// Auth cookie kontrolü
function isAuthed(req) {
  const cookie = req.headers.cookie || '';
  return cookie.split('; ').some(c => c.startsWith('radar_auth='));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  // Şifre korumalı
  if (!isAuthed(req)) {
    return res.status(401).json({ error: { message: 'Yetkisiz. Önce giriş yapın.' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: { message: 'GEMINI_API_KEY ayarlanmamış' } });
  }

  try {
    const { messages, tools, max_tokens } = req.body || {};
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: { message: 'messages alanı gerekli' } });
    }

    // Anthropic messages → Gemini contents
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) }],
    }));

    // Web araması talebi varsa Gemini'nin Google Search grounding'i aç
    const useWebSearch = Array.isArray(tools) && tools.some(t =>
      t.type?.startsWith('web_search') || t.name === 'web_search'
    );

    const body = {
      contents,
      generationConfig: {
        maxOutputTokens: Math.min(max_tokens || 1500, 8000),
        temperature: 0.7,
      },
    };
    if (useWebSearch) {
      body.tools = [{ google_search: {} }];
    }

    const model = useWebSearch ? 'gemini-2.0-flash' : 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      return res.status(500).json({
        error: { message: data.error?.message || 'Gemini API hatası' }
      });
    }

    // Gemini response → Anthropic content blocks formatına çevir
    const text = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';

    return res.status(200).json({
      content: [{ type: 'text', text }],
      stop_reason: 'end_turn',
      model: 'gemini-2.0-flash',
    });
  } catch (e) {
    console.error('AI proxy error:', e);
    return res.status(500).json({
      error: { message: e.message || 'Sunucu hatası' }
    });
  }
}
