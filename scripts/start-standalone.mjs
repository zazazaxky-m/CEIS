// Runs the `output: 'standalone'` build locally / in CI the same way the Docker
// image does: static assets and public/ must sit next to server.js.
import { cpSync, existsSync } from 'node:fs'
import { spawn } from 'node:child_process'

const root = '.next/standalone'
if (!existsSync(`${root}/server.js`)) {
  console.error('No standalone build found. Run `npm run build` first.')
  process.exit(1)
}
cpSync('.next/static', `${root}/.next/static`, { recursive: true })
cpSync('public', `${root}/public`, { recursive: true })

const child = spawn(process.execPath, ['server.js'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, PORT: process.env.PORT || '3000', HOSTNAME: process.env.HOSTNAME || '0.0.0.0' },
})
child.on('exit', (code) => process.exit(code ?? 0))
