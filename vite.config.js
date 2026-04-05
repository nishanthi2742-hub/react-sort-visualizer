export default {
  base: '/nishanthi/',
  server: {
    host: '0.0.0.0',
    port: 5700,
    strictPort: true,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
      clientPort: 80 
    }
  }
}
