export interface Env {
  SUPABASE_URL: string;
  SUPABASE_KEY: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers': 'Content-Type',
        }
      });
    }

    if (request.method === 'POST') {
      try {
        const data = await request.json();
        // TODO: Analyze Data
        // TODO: Save to Supabase
        
        return new Response(JSON.stringify({ status: 'ok' }), {
          headers: { 'Access-Control-Allow-Origin': '*' }
        });
      } catch (e) {
        return new Response('Error', { status: 400 });
      }
    }

    return new Response('BotBlocker Ads Worker v0.1');
  },
};
