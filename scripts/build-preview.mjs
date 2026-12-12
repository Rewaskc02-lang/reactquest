import { build } from 'esbuild';

await build({
  entryPoints: ['src/preview-runtime.jsx'],
  outfile: 'src/preview-runtime.generated.js',
  bundle: true,
  minify: true,
  format: 'iife',
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'inline',
});
