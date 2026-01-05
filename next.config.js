/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  compiler: {
    // Habilita la integración de styled-components para SSR y display names
    styledComponents: true,
  },
};
