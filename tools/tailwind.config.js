/* Build-time config. The design tokens live in ../shared/tailwind.config.js,
   so there is still only one place to change a colour, font or spacing value. */
const shared = require('../shared/tailwind.config.js');

module.exports = {
  ...shared,
  content: ['../apps/**/*.html', '../index.html'],
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
};
