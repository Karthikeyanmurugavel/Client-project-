/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hides the on-screen dev indicator (the "N" badge / issue counter) in the
  // corner during `next dev`. It never appears in production either way.
  // Compile and runtime errors are still reported in the terminal.
  devIndicators: false,
};

export default nextConfig;
