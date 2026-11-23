export type ApiRewrite = Readonly<{
  destination: string;
  source: "/api/:path*";
}>;

export function createApiRewrite(apiBaseUrl: string): ApiRewrite {
  return {
    source: "/api/:path*",
    destination: `${apiBaseUrl.replace(/\/$/, "")}/:path*`,
  };
}
