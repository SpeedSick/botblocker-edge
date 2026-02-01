import { botBlocker } from '@botblocker/nextjs';

export default botBlocker({
  shadowMode: false, // Actually block for this test
  aggressive: true,  // Test header heuristics
  honeypotPath: '/api/honey'
});

export const config = {
  matcher: '/:path*',
};
