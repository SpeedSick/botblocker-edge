"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.botBlocker = botBlocker;
const core_1 = require("@botblocker/core");
const server_1 = require("next/server");
function botBlocker(config = {}) {
    // Defaults
    const finalConfig = {
        allowSeoBots: true,
        aggressive: false,
        shadowMode: false,
        ...config
    };
    return async function middleware(req) {
        const ua = req.headers.get('user-agent') || '';
        const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown';
        const path = req.nextUrl.pathname;
        // 1. Honeypot Check
        if (finalConfig.honeypotPath && path === finalConfig.honeypotPath) {
            console.warn(`[BotBlocker] HONEYPOT TRIGGERED by ${ip} (UA: ${ua})`);
            return new server_1.NextResponse('Nothing to see here', { status: 404 });
        }
        // 2. Core Detection
        // Convert headers to Record<string, string>
        const headers = {};
        req.headers.forEach((val, key) => {
            headers[key] = val;
        });
        const result = (0, core_1.detectBot)({
            userAgent: ua,
            ip: typeof ip === 'string' ? ip : undefined,
            path,
            headers
        }, finalConfig);
        if (result.isBot) {
            const msg = `[BotBlocker] Detected ${result.botName} (UA: ${ua})`;
            if (finalConfig.shadowMode) {
                console.warn(`${msg} - ALLOWED (Shadow Mode)`);
                return server_1.NextResponse.next();
            }
            console.warn(`${msg} - BLOCKED`);
            // Return 403 Forbidden or 404 Not Found (stealthier)
            return new server_1.NextResponse('Access Denied', { status: 403 });
        }
        return server_1.NextResponse.next();
    };
}
