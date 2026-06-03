// Cookie kontrol — sayfa ilk yüklendiğinde tetiklenir
export function checkAuth() {
  if (typeof document === 'undefined') return false;
  return document.cookie.split('; ').some(c => c.startsWith('radar_auth='));
}
