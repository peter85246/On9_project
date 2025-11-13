import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { networkInterfaces } from 'os'

// 獲取本機 IP 地址
function getLocalIPAddress() {
  const nets = networkInterfaces()
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      // 跳過內部（如 127.0.0.1）和非 IPv4 地址
      if (net.family === 'IPv4' && !net.internal) {
        return net.address
      }
    }
  }
  return 'localhost'
}

const localIP = getLocalIPAddress()

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // 允許外部訪問
    port: 5173,
    strictPort: false,
    open: true, // 自動開啟瀏覽器
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: false,
    open: true
  },
  define: {
    // 將本機 IP 注入到應用程式中
    __LOCAL_IP__: JSON.stringify(localIP),
  }
})
