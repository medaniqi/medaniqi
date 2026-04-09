/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  // Optional: Add if you use images/links
  images: {
    unoptimized: true,
  },
};

// For GitHub Pages (ensure CNAME is copied)
const fs = require("fs");
if (process.env.NODE_ENV === "production") {
  nextConfig.afterExport = async () => {
    fs.copyFileSync("CNAME", "out/CNAME");
  };
}

module.exports = nextConfig;
