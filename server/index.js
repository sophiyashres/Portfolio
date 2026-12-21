import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import express from 'express';

const { values } = parseArgs({
  options: {
    host: { type: 'string', default: '127.0.0.1' },
    port: { type: 'string', default: process.env.PORT || '5174' },
  },
});
const dist = resolve(import.meta.dirname, '../dist');
const port = Number(values.port);

if (!existsSync(resolve(dist, 'contact.html'))) {
  throw new Error('Run npm run build before starting the portfolio server.');
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Use a port between 1 and 65535.');
}

const app = express();
app.disable('x-powered-by');
app.use(express.static(dist));
app.listen(port, values.host, () => {
  console.log(`Portfolio running at http://${values.host}:${port}/`);
});
