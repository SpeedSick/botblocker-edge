// BotBlocker Ads - Client Script
// 1. Collects Browser Signals
// 2. Generates Fingerprint (Basic)
// 3. Reports to Edge Worker

const ENDPOINT = 'https://api.botblocker.com/v1/event'; // Placeholder

interface BotSignal {
  url: string;
  referrer: string;
  screen: string;
  timezone: string;
  language: string;
  webdriver: boolean;
  ua: string;
}

function collectSignals(): BotSignal {
  return {
    url: window.location.href,
    referrer: document.referrer,
    screen: `${window.screen.width}x${window.screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    webdriver: navigator.webdriver || false,
    ua: navigator.userAgent
  };
}

async function report() {
  const signals = collectSignals();
  
  // Basic console log for now
  console.log('[BotBlocker] Signals:', signals);

  // TODO: Send to Worker
  /*
  try {
    await fetch(ENDPOINT, {
      method: 'POST',
      body: JSON.stringify(signals),
      keepalive: true
    });
  } catch (e) {
    // Fail silently
  }
  */
}

// Auto-init
if (document.readyState === 'complete') {
  report();
} else {
  window.addEventListener('load', report);
}
