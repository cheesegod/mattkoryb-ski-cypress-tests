const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: "https://mattkoryb.ski",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
