import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.replace('/');
      } else {
        setError('Şifre yanlış. Tekrar deneyin.');
      }
    } catch (e) {
      setError('Bağlantı hatası. Tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <div style={styles.logo}>RADAR<span style={{color:'#2d6e3e'}}>.</span>SA</div>
        <div style={styles.sub}>Suudi Arabistan Ev Tekstili Trend Radarı</div>
        <form onSubmit={submit} style={styles.form}>
          <label style={styles.label}>Şifre</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            placeholder="Şifrenizi girin"
            autoFocus
          />
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button} disabled={loading || !password}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>
        <div style={styles.footer}>Yetkisiz erişim engellenir</div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#faf6ec',
    padding: 20,
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  card: {
    background: '#ffffff',
    border: '1px solid #d8d2c2',
    borderRadius: 10,
    padding: 36,
    maxWidth: 380,
    width: '100%',
    boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
  },
  logo: {
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: '0.02em',
    color: '#1a2520',
  },
  sub: {
    fontSize: 13,
    color: '#6c7368',
    marginTop: 6,
    marginBottom: 28,
  },
  form: { display: 'flex', flexDirection: 'column', gap: 8 },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: '#4a5650',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  input: {
    padding: '12px 14px',
    border: '1px solid #d8d2c2',
    borderRadius: 6,
    fontSize: 15,
    background: '#faf6ec',
    outline: 'none',
    fontFamily: 'inherit',
  },
  error: {
    background: '#ecd0d0',
    color: '#a23b3b',
    padding: '8px 12px',
    borderRadius: 6,
    fontSize: 13,
    marginTop: 4,
  },
  button: {
    marginTop: 12,
    padding: '12px 20px',
    background: 'linear-gradient(135deg, #2d6e3e 0%, #1f5230 100%)',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#8a8f88',
    marginTop: 24,
  },
};
