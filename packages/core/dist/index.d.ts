export type BlockReason = 'ua-blocklist' | 'honeypot' | 'ip-blocklist' | 'heuristic-missing-headers' | 'heuristic-bad-ua';
export interface BotDetectionResult {
    isBot: boolean;
    reason?: BlockReason;
    botName?: string;
    score?: number;
}
export interface DetectionOptions {
    userAgent?: string;
    ip?: string;
    path?: string;
    headers?: Record<string, string>;
}
export interface BotBlockerConfig {
    allowSeoBots?: boolean;
    aggressive?: boolean;
}
export declare function detectBot(options: DetectionOptions, config?: BotBlockerConfig): BotDetectionResult;
