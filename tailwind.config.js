// Build the page styles after any change to index.html:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o tailwind.css --minify
module.exports = {
  content: ["./index.html"],
  darkMode: "class",
  theme: { extend: { fontFamily: { sans: ["Inter", "sans-serif"] } } },
};
