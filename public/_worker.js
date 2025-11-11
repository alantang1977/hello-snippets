// ============================================
// Cloudflare Pages 内联 Worker
// 此文件放在 public/_worker.js 位置
// Pages 会自动使用此 Worker
// ============================================

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // API 端点：检查链接状态
    if (url.pathname === '/api/check-link') {
      const subscriptionUrl = 'https://mi1.tcsub999.netlib.re/TC520/99';
      
      try {
        const response = await fetch(subscriptionUrl, {
          method: 'HEAD',
          signal: AbortSignal.timeout(5000)
        });
        
        const isActive = response.ok || (response.status >= 200 && response.status < 400);
        
        return new Response(JSON.stringify({ 
          active: isActive,
          status: response.status
        }), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        });
      } catch (error) {
        return new Response(JSON.stringify({ 
          active: false,
          error: error.message
        }), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        });
      }
    }
    
    // 让 Pages 处理静态文件
    return env.ASSETS.fetch(request);
  },
};
