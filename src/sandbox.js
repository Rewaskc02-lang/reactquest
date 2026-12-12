const previewStyles = 'html{color-scheme:light}body{margin:0;padding:18px;color:#31212b;background:#fff8ef;font:15px/1.5 system-ui,sans-serif}nav{margin-bottom:16px}h2,h3{line-height:1.15}a{color:#a43a32}article{background:#fff;border:1px solid #ead4c7;padding:12px 15px;margin:12px 0;border-radius:9px}article h3,article p{margin:0 0 6px}button,input,select{font:inherit;padding:5px 8px;margin:3px;color:#31212b}button{cursor:pointer}p{margin-block:8px}';

export async function sandboxDocument(input) {
  const { default: runtime } = await import('./preview-runtime.generated.js?raw');
  const json = JSON.stringify(input).replaceAll('<', '\\u003c');
  return `<!doctype html><html lang="en"><meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>React Quest sandbox</title><style>${previewStyles}</style>
  <div id="app"></div><script type="application/json" id="input">${json}</script>
  <script>${runtime.replace(/<\/script/gi, '<\\/script')}</script></html>`;
}

export async function compileFiles(files) {
  const { transform } = await import('sucrase');
  return Object.fromEntries(Object.entries(files).map(([name, code]) => [
    name, transform(code, { transforms: ['jsx', 'imports'], production: true, filePath: name }).code,
  ]));
}
