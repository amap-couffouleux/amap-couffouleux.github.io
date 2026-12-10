import { defineConfig } from '@pandacss/dev';
import { createPreset } from '@park-ui/panda-preset';

export default defineConfig({
  preflight: true,
  presets: [
    '@pandacss/preset-base',
    createPreset({
      accentColor: 'cyan',
      additionalColors: ['green', 'red', 'blue'],
    }),
  ],

  patterns: {
    extend: {
      container: {
        defaultValues: {
          maxWidth: '5xl',
          p: 2,
          // Panda v2 lets the pattern's px win over p, so restate the inline padding explicitly
          px: { base: 2, md: 6, lg: 8 },
        },
      },
    },
  },

  include: ['./src/**/*.{ts,tsx,js,jsx,astro}'],
  exclude: [],
  jsxFramework: 'react',
  jsxStyleProps: 'minimal',
  outdir: 'styled-system',
});
