const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    //đường dẫn mặt định
    baseUrl: "http://localhost:3000",

    //kích thước mặt định
    viewportHeight:700,
    viewportWidth:1280,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});