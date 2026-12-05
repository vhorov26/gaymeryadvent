// Проксі входу Google: /__/auth/* і /__/firebase/* → gaymery-advent.firebaseapp.com.
// Завдяки цьому вхід іде з того самого домену, і Safari/iPhone його не блокує.
const FB = 'gaymery-advent.firebaseapp.com';
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/__/auth/') || u.pathname.startsWith('/__/firebase/')) {
      u.protocol = 'https:'; u.hostname = FB; u.port = '';
      return fetch(new Request(u.toString(), req), { redirect: 'manual' });
    }
    return env.ASSETS.fetch(req);
  }
};
