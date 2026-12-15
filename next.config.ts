import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/base-path";

const nextConfig: NextConfig = {
  // granula.sk/porovnavac (lib/base-path.ts)
  basePath: BASE_PATH,
  // docs/METODIKA.md sa číta pri zostavení stránky Metodika
  outputFileTracingIncludes: { "/metodika": ["./docs/METODIKA.md"] },
};

export default nextConfig;
