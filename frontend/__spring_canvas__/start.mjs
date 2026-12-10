import { createServer } from 'vite'
const port = Number(process.env.PORT || 3000)
const server = await createServer({ configFile: new URL('../vite.config.ts', import.meta.url).pathname, root: new URL('..', import.meta.url).pathname, server: { port, host: '127.0.0.1', hmr: false } })
await server.listen()
server.printUrls()
