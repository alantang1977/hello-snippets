// ============================================
// Cloudflare Pages Functions API
// 备选方案：如果不使用 _worker.js，使用此文件
// 路径: /api/check-link
// ============================================

export async function onRequest(context) {
  const subscriptionUrl = '请填写你的订阅链接';
  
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
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ 
      active: false,
      error: error.message
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache'
      }
    });
  }
}
