import { defineConfig } from '@prisma/config'

export default defineConfig({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp',
    },
  },
  generator: {
    client: {
      output: './app/generated/prisma',
      provider: "prisma-client",
      moduleFormat: "esm"
    },
  },
  migrations: {
    seed: 'tsx prisma/seed.ts',
  },
})