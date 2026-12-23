module.exports = config => {
  // Pass-through copy
  config.addPassthroughCopy({
    static: "/",
    "src/js": "js",
    "content/images/dimensions-discover.png": "images/dimensions-discover.png",
    "content/images/dive-log.png": "images/dive-log.png",
    "content/images/opendivespots.png": "images/opendivespots.png",
    "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2":
      "fonts/newsreader-latin-wght-normal.woff2",
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2":
      "fonts/ibm-plex-mono-latin-400-normal.woff2",
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2":
      "fonts/ibm-plex-mono-latin-500-normal.woff2",
  });

  // robots.txt is a template that gets rendered
  // (no pass-through copy needed)

  // Date filter for sitemap (ISO 8601)
  config.addFilter("dateFilter", date => {
    return new Date(date).toISOString().split("T")[0];
  });

  // Provide current date to sitemap
  config.addGlobalData("now", new Date());

  return {
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "public",
    },
  };
};
