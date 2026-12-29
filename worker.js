// Preserve the redirect already used in production.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'lievito-pasteleria.cjherrera-trabajo.workers.dev') {
      url.protocol = 'https:';
      url.host = 'lievito-pasteleria.cjherrera-trabajo.workers.dev';
      return Response.redirect(url.href, 301);
    }
    const response = await env.ASSETS.fetch(request);
    if (url.pathname === '/deployment.json') {
      const result = new Response(response.body, response);
      result.headers.set('Cache-Control', 'no-store');
      result.headers.set('X-Robots-Tag', 'noindex');
      return result;
    }
    return response;
  }
};
