module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:arquivo(.*\\.(?:webp|png|jpg|svg))', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }, { source: '/casos/:arquivo*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }, { source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
    ] }];
  },
};
