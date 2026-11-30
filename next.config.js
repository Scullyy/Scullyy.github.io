const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

module.exports = withNextra({
  webpack(config, { dev }) {
    if (!dev) config.cache = false;
    return config;
  },
})
