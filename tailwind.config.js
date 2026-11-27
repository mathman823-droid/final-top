/*
 * Builds tailwind.css (replaces the old cdn.tailwindcss.com script).
 * Re-run after adding new Tailwind classes to any page:
 *
 *   npx tailwindcss@3 -c tailwind.config.js -o tailwind.css --minify
 */
module.exports = {
  content: ['./*.html', './*.js'],
  theme: { extend: {} },
};
