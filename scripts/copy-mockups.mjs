import { cpSync } from 'node:fs';

for (const name of ['oneromania0', 'oneromania1', 'oneromania2']) {
  cpSync(`${name}/dist`, `dist/${name}`, { recursive: true });
}
