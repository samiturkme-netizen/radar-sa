import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { checkAuth } from '../lib/auth';

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (router.pathname === '/login') {
      setReady(true);
      return;
    }
    if (!checkAuth()) {
      router.replace('/login');
    } else {
      setReady(true);
    }
  }, [router.pathname]);

  return (
    <>
      <Head>
        <title>RADAR.SA — Suudi Arabistan Ev Tekstili Trend Radarı</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="description" content="Asya tedarikçileri için Suudi Arabistan ev tekstili pazar radarı" />
        <meta name="theme-color" content="#2d6e3e" />
      </Head>
      {ready ? <Component {...pageProps} /> : (
        <div style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#faf6ec', fontFamily: 'system-ui', color: '#4a5650', fontSize: 14
        }}>
          Yükleniyor...
        </div>
      )}
    </>
  );
}
