// @ts-check
const {devices}=require('@playwright/test');


const config= 
{
 testDir: './tests',
 
  timeout: 30 * 1000,
  expect: {
    timeout: 3000
  },
  reporter: 'html',

  use: {
    browsername:'chromium',
    headless: false,
    screenshot:'on',
    trace:'retain-on-failure' // trace report only on failures
    //trace: 'on-first-retry' // only test retires after failure 
      },

};

module.exports=config 

//so the configured things will be used accross the projext

