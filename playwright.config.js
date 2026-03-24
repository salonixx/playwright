// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 * 1000,
  expect:{
    timeout: 5000
  },
  reporter:'html',
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'on',
    ignoreHTTPSErrors: true,


  },
  
  // use: {
  //   headless: false, 
  //   screenshot: 'on',
  // },
  // projects: [
  //   { name: 'Chromium', use: { browserName: 'chromium' } },
  //   { name: 'Firefox',  use: { browserName: 'firefox' } },
  //   { name: 'WebKit',   use: { browserName: 'webkit' } },
  // ],
  
});
module.exports = config;

