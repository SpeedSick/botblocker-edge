import { detectBot, BotBlockerConfig as CoreConfig } from '@botblocker/core';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export interface BotBlockerConfig extends CoreConfig {
  /**
   * If true, bots are detected but NOT blocked.
   * Useful for testing false positives.
   * @default false
   */
  shadowMode?: boolean;

  /**
   * Path to a hidden honeypot route (e.g. '/api/secret-sauce')
   * If a request hits this, it is blocked immediately.
   */
  honeypotPath?: string;
}

export function botBlocker(config: BotBlockerConfig = {}) {
  // Defaults
  const finalConfig = {
    allowSeoBots: true,
    aggressive: false,
    shadowMode: false,
    ...config
  };

  return async function middleware(req: NextRequest) {
    const ua = req.headers.get('user-agent') || '';
    const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown';
    const path = req.nextUrl.pathname;

    // 1. Honeypot Check
    if (finalConfig.honeypotPath && path === finalConfig.honeypotPath) {
       console.warn(`[BotBlocker] HONEYPOT TRIGGERED by ${ip} (UA: ${ua})`);
       return new NextResponse('Nothing to see here', { status: 404 });
    }

    // 2. Core Detection
    // Convert headers to Record<string, string>
    const headers: Record<string, string> = {};
    req.headers.forEach((val, key) => {
      headers[key] = val;
    });

    const result = detectBot({
      userAgent: ua,
      ip: typeof ip === 'string' ? ip : undefined,
      path,
      headers
    }, finalConfig);

    if (result.isBot) {
      const msg = `[BotBlocker] Detected ${result.botName} (UA: ${ua})`;
      
      if (finalConfig.shadowMode) {
        console.warn(`${msg} - ALLOWED (Shadow Mode)`);
        return NextResponse.next();
      }
      
      console.warn(`${msg} - BLOCKED`);
      // Return 403 Forbidden or 404 Not Found (stealthier)
      return new NextResponse('Access Denied', { status: 403 });
    }

    return NextResponse.next();
  };
}
