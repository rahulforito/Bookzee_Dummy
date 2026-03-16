import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        customerDashboard: resolve(__dirname, 'customer/dashboard.html'),
        customerShop: resolve(__dirname, 'customer/shop.html'),
        partnerDashboard: resolve(__dirname, 'partner/dashboard.html'),
        barberDashboard: resolve(__dirname, 'barber/dashboard.html')
      }
    }
  }
});
