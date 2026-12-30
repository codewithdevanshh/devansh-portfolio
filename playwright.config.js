import {defineConfig} from '@playwright/test'
export default defineConfig({
 workers: 1,
 use:{baseURL:process.env.PREVIEW_URL || 'http://127.0.0.1:4173', launchOptions:{executablePath:process.env.CHROMIUM_PATH}},
 webServer:process.env.PREVIEW_URL?undefined:{command:'npm run preview',url:'http://127.0.0.1:4173'}
})
