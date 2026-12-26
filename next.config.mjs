/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Links to an older résumé still open the current one.
  redirects: async () => [
    {
      source: "/documents/Rayhaan_Farooq_Resume_F26.pdf",
      destination: "/documents/Rayhaan_Farooq_Resume_2027.pdf",
      permanent: false,
    },
  ],
};

export default nextConfig;
