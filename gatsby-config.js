/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  pathPrefix: `/vilnius-lithuania`,
  siteMetadata: {
    title: `Vilnius-Lithuania 2025`,
    description: `Vilnius iGEM 2025 wiki page`,
    siteUrl: `https://2025.igem.wiki/vilnius-lithuania`,
  },
  plugins: [
    "gatsby-plugin-postcss",
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        "icon": "src/static/favicon.svg"
      }
    },
  ],
}