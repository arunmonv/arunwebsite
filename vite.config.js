import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Polling avoids Windows EBUSY crashes from fs.watch when image files are
      // copied in while the server runs, and still picks up new files in public/.
      usePolling: true,
      interval: 500,
    },
  },
})
