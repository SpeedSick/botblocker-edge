// Core detection logic

export type BlockReason = 'ua-blocklist' | 'honeypot' | 'ip-blocklist' | 'heuristic-missing-headers' | 'heuristic-bad-ua';

export interface BotDetectionResult {
  isBot: boolean;
  reason?: BlockReason;
  botName?: string;
  score?: number; // 0-100 (100 = definitely bot)
}

export interface DetectionOptions {
  userAgent?: string;
  ip?: string;
  path?: string;
  headers?: Record<string, string>; // Lowercase headers
}

export interface BotBlockerConfig {
  allowSeoBots?: boolean;
  aggressive?: boolean;
}

// Compiled Regex for performance
const BOT_REGEX = /bot|spider|crawl|scrape|http|curl|wget|python|java|libwww|ahrefs|semrush|mj12|dotbot|petalbot|bytespider|gptbot|claude|ccbot|diffbot|facebookexternalhit|google-extended|oai-searchbot|perplexity|omgili|anthropic|cohere/i;
const SEO_REGEX = /googlebot|bingbot|yandex|duckduckbot|baiduspider|twitterbot|facebookexternalhit|linkedinbot|slackbot|discordbot/i;

export function detectBot(options: DetectionOptions, config: BotBlockerConfig = { allowSeoBots: true }): BotDetectionResult {
  const ua = options.userAgent || '';
  const lowerUA = ua.toLowerCase();
  
  // 1. Missing User Agent (Suspicious)
  if (!ua) {
    return { isBot: true, reason: 'heuristic-missing-headers', botName: 'Missing UA', score: 90 };
  }

  // 2. Explicit Bot Match
  const isBotMatch = BOT_REGEX.test(lowerUA);
  const isSeoMatch = SEO_REGEX.test(lowerUA);

  if (isBotMatch) {
    // If it's a known SEO bot and we allow them, let it pass
    // BUT: "Google-Extended" is AI scraping, "Googlebot" is search.
    // My regex above puts 'google-extended' in BOT_REGEX.
    // If it matches SEO_REGEX and allowSeoBots is true, we might return false.
    // However, if it *also* matches a specific "bad bot" list (like Google-Extended), we should block.
    
    // Check specific AI blockers first (high priority)
    if (lowerUA.includes('google-extended') || lowerUA.includes('gptbot') || lowerUA.includes('claude')) {
       return { isBot: true, reason: 'ua-blocklist', botName: 'AI-Scraper', score: 100 };
    }

    if (config.allowSeoBots && isSeoMatch) {
      return { isBot: false };
    }

    return { isBot: true, reason: 'ua-blocklist', botName: 'Known Bot', score: 100 };
  }

  // 3. Heuristics (Aggressive Mode)
  // Real browsers usually have Accept-Language. Bots often don't.
  if (config.aggressive && options.headers) {
    if (!options.headers['accept-language']) {
       return { isBot: true, reason: 'heuristic-missing-headers', botName: 'Missing Accept-Language', score: 70 };
    }
  }

  return { isBot: false };
}
