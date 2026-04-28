import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    open: true,
    // 监听所有网卡，同事可在局域网用「本机IPv4:3000」访问
    host: true
  }
})
