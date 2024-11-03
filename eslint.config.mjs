import globals from "globals";
import pluginJs from "@eslint/js";


/** @type {import('eslint').Linter.Config[]} */
export default [
  pluginJs.configs.recommended,
  {
    rules: {
      "no-unused-vars": "warn"
    }
  },
  {files: ["**/*.js"], languageOptions: {sourceType: "commonjs"}},
  {ignores: ["**/config.js", "**/index.js"]},
  {languageOptions: { globals: globals.browser }},
];