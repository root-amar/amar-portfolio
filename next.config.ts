/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.plugins.push({
      apply(compiler: any) {
        if (compiler.outputFileSystem && compiler.outputFileSystem.mkdir) {
          const origMkdir = compiler.outputFileSystem.mkdir;
          compiler.outputFileSystem.mkdir = function (
            dir: string,
            options: any,
            callback: any
          ) {
            let cb = callback;
            let opt = options;
            if (typeof opt === "function") {
              cb = opt;
              opt = { recursive: true };
            }
            const attempt = (n: number) => {
              origMkdir.call(
                compiler.outputFileSystem,
                dir,
                opt,
                (err: any, ...args: any[]) => {
                  if (err && err.code === "EPERM" && n < 6) {
                    setTimeout(() => attempt(n + 1), 60 * n);
                  } else {
                    cb(err, ...args);
                  }
                }
              );
            };
            attempt(1);
          };
        }
      },
    });
    return config;
  },
};

export default nextConfig;
