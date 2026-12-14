/** Comando compatibile con le istruzioni precedenti; unica logica in versiona_risorse.py. */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./versiona_risorse.py', import.meta.url));
const python = process.platform === 'win32' ? 'python' : 'python3';
const result = spawnSync(python, [script, ...process.argv.slice(2)], { stdio: 'inherit' });
if (result.error) {
    console.error('Impossibile eseguire Python:', result.error.message);
}
process.exitCode = result.status ?? 1;
