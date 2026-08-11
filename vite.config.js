import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createReadStream } from 'node:fs'
import { readdir, stat } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { categoryFolders, oneDriveRoot } from './config/oneDriveFolders.js'

function reportsApi() {
  return {
    name: 'reports-api',
    configureServer(server) {
      server.middlewares.use('/api', async (request, response, next) => {
        const url = new URL(request.url ?? '/', 'http://localhost')
        const pathParts = url.pathname.split('/').filter(Boolean)
        const [category, dataType, action] = pathParts

        if (request.method !== 'GET') {
          next()
          return
        }

        try {
          const folderName = categoryFolders[category]

          if (!folderName || dataType !== 'reports') {
            response.statusCode = 404
            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify({ error: 'Reports folder not found.' }))
            return
          }

          const reportsDirectory = resolve(oneDriveRoot, folderName)

          if (!reportsDirectory.startsWith(`${oneDriveRoot}${sep}`)) {
            response.statusCode = 400
            response.end('Invalid reports folder')
            return
          }

          if (!action) {
            const entries = await readdir(reportsDirectory, { withFileTypes: true })
            const files = await Promise.all(
              entries
                .filter((entry) => entry.isFile())
                .map(async (entry) => {
                  const details = await stat(resolve(reportsDirectory, entry.name))
                  return {
                    name: entry.name,
                    size: details.size,
                    updatedAt: details.mtime.toISOString(),
                  }
                }),
            )

            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify(files))
            return
          }

          if (action === 'download') {
            const fileName = url.searchParams.get('name')
            const filePath = resolve(reportsDirectory, fileName ?? '')

            if (!fileName || !filePath.startsWith(`${reportsDirectory}${sep}`)) {
              response.statusCode = 400
              response.end('Invalid file name')
              return
            }

            response.setHeader('Content-Disposition', `attachment; filename="${fileName}"`)
            createReadStream(filePath).pipe(response)
            return
          }

          response.statusCode = 404
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({ error: 'API endpoint not found.' }))
        } catch {
          response.statusCode = 500
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({ error: 'Unable to read the reports folder.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), reportsApi()],
})
