# BotBlocker Edge 🛡️

**The only Edge-native bot protection that stops AI scrapers AND ad fraud.**

Runs on Vercel Edge Middleware, Cloudflare Workers, or any JS runtime. Zero dependencies.

## Features

- **🚫 Stop AI Scrapers:** Blocks GPTBot, Claude, Bytespider, and 20+ others instantly.
- **💸 Ad Fraud Protection:** Detects "headless" bots and scripts draining your ad budget (Aggressive Mode).
- **🍯 Honeypot Strategy:** Traps dumb crawlers in hidden paths.
- **👻 Shadow Mode:** Log attacks without blocking real users (safe testing).

## Installation

```bash
npm install @botblocker/nextjs
```

## Usage (Next.js)

Create `middleware.ts` in your project root:

```typescript
import { botBlocker } from '@botblocker/nextjs';

export default botBlocker({
  // SAFETY: Start in shadow mode to see what would be blocked
  shadowMode: true, 
  
  // OPTIONAL: Block suspicious traffic (missing headers, etc.)
  // Recommended for landing pages running Ads.
  aggressive: true,

  // OPTIONAL: Catch crawlers hitting hidden paths
  honeypotPath: '/api/honey' 
});

export const config = {
  matcher: '/:path*',
};
```

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `shadowMode` | `boolean` | `false` | If true, logs to console but allows request. |
| `aggressive` | `boolean` | `false` | Checks for missing browser headers (e.g. Accept-Language). High protection for Ad Landing pages. |
| `allowSeoBots` | `boolean` | `true` | Allow Googlebot, Bingbot, etc. Set to `false` for private apps. |
| `honeypotPath` | `string` | `undefined` | A path that should never be visited. If visited, the IP is flagged. |

## Why "Aggressive Mode"?

Real human browsers **always** send specific headers (like `Accept-Language`).
Bots (Python scripts, curl, headless chrome) often forget these.
Enable `aggressive: true` on your marketing landing pages to stop paying for bot clicks.

## License

MIT
