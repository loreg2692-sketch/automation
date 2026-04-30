require("dotenv").config();

const base = {
  requireModule: ["ts-node/register/transpile-only"],
  format: ["progress", "@cucumber/pretty-formatter"],
  formatOptions: {
    snippetInterface: "async-await",
  },
  parallel: process.env.CI === "true" ? 1 : 0,
};

module.exports = {
  default: {
    ...base,
    paths: ["features/**/*.feature"],
    require: [
      "src/support/world.ts",
      "src/support/hooks.ts",
      "src/pages/LoginPage.ts",
      "src/steps/signin.steps.ts",
    ],
  },
  p0: {
    ...base,
    paths: ["features/**/*.feature"],
    require: [
      "src/support/world.ts",
      "src/support/hooks.ts",
      "src/pages/LoginPage.ts",
      "src/steps/signin.steps.ts",
    ],
    tags: "@p0",
  },
};
