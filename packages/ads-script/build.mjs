import * as esbuild from 'esbuild';

await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  minify: true,
  outfile: 'dist/botblocker.js',
  target: ['es2017'],
  platform: 'browser',
});

console.log('✅ Ads Script Built: dist/botblocker.js');
