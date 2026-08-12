import type { NextConfig } from "next";

function githubPagesBasePath() {
  if (process.env.GITHUB_ACTIONS !== "true") return "";
  const repositoryName = process.env.GITHUB_REPOSITORY?.split("/").at(-1) ?? "";
  if (!repositoryName || repositoryName.endsWith(".github.io")) return "";
  return `/${repositoryName}`;
}

const basePath = githubPagesBasePath();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
