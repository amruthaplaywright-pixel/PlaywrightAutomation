// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { report } from 'node:process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const Config =({
  testDir: './tests',
  timeout : 70* 1000,
  expect :{

    timeout:40*1000,
  },

 

  use: {

        
    browserName: 'firefox',
    headless: false,
    reporter: 'html',
     viewport: { width: 1366, height: 720 }
  }
});

 module.exports = Config