import { BotBlockerConfig as CoreConfig } from '@botblocker/core';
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
export declare function botBlocker(config?: BotBlockerConfig): (req: NextRequest) => Promise<NextResponse<unknown>>;
