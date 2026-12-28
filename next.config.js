// Só roda script e faz chamada do próprio domínio. 'unsafe-inline' é exigido pelas páginas estáticas do Next;
// 'unsafe-eval' só no modo de desenvolvimento.
const scripts = `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}; connect-src 'self'`;

const { withBotId } = require('botid/next/config');

module.exports = withBotId({
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:arquivo(.*\\.(?:webp|png|jpg|svg))', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }, { source: '/casos/:arquivo*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }, { source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: `default-src 'self'; img-src 'self' data: blob:; media-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; ${scripts}` },
    ] }];
  },
});
