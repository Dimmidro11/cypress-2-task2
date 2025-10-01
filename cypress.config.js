const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'e9ar5m',
  e2e: {
    baseUrl: "https://petstore.swagger.io/v2",
    retries: 1,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
