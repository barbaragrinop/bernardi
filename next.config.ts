import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Libera abrir o `yarn dev` pelo celular na mesma rede (http://192.168.1.11:3000).
  // Só vale em desenvolvimento. Se o IP do computador mudar, atualize aqui.
  allowedDevOrigins: ["192.168.1.11"],
  // Esconde o botão "N" e os avisos do Next na tela durante o desenvolvimento
  // (erros de compilação e de execução continuam aparecendo).
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
