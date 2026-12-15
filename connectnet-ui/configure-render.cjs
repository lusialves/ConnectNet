const fs = require('node:fs');
const raw = process.argv[2];
try {
  const url = new URL(raw);
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.onrender.com') || url.hostname === 'substituir-pelo-servico.onrender.com' || url.username || url.password || url.pathname !== '/' || url.search || url.hash || url.port) throw Error();
  const file = 'vercel.json'; const cfg = JSON.parse(fs.readFileSync(file));
  cfg.rewrites[0].destination = url.origin + '/api/v1/:path*';
  fs.writeFileSync(file, JSON.stringify(cfg,null,2)+'\n'); console.log('API configurada:',url.origin);
} catch { console.error('Uso: npm run configure -- https://SEU-SERVICO.onrender.com (URL real do Render)'); process.exitCode=1; }
