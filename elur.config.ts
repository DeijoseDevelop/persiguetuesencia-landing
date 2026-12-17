import { defineConfig } from "@elurjs/kit/config";

export default defineConfig({
  lang: "es",
  site: "https://persiguetuesencia.com",
  cache: {
    dir: ".elur/cache",
    defaultRevalidate: 60,
  },
  security: {
    headers: true,
  },
});
