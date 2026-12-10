import { defineConfig } from '@pandacss/dev';
import { animationStyles } from '~/theme/animation-styles';
import { blue } from '~/theme/colors/blue';
import { green } from '~/theme/colors/green';
import { neutral } from '~/theme/colors/neutral';
import { red } from '~/theme/colors/red';
import { conditions } from '~/theme/conditions';
import { globalCss } from '~/theme/global-css';
import { keyframes } from '~/theme/keyframes';
import { layerStyles } from '~/theme/layer-styles';
import { recipes, slotRecipes } from '~/theme/recipes';
import { textStyles } from '~/theme/text-styles';
import { colors } from '~/theme/tokens/colors';
import { durations } from '~/theme/tokens/durations';
import { shadows } from '~/theme/tokens/shadows';
import { zIndex } from '~/theme/tokens/z-index';

export default defineConfig({
  preflight: true,
  presets: ['@pandacss/preset-base', '@pandacss/preset-panda'],
  plugins: [
    {
      // Park UI uses Radix colors instead of Panda's 50-950 scales
      name: 'Remove Panda Preset Colors',
      hooks: {
        'preset:resolved': ({ utils, preset, name }) =>
          name === '@pandacss/preset-panda'
            ? utils.omit(preset, ['theme.tokens.colors', 'theme.semanticTokens.colors'])
            : preset,
      },
    },
  ],

  globalCss,
  conditions,
  theme: {
    extend: {
      animationStyles,
      recipes,
      slotRecipes,
      keyframes,
      layerStyles,
      textStyles,
      tokens: {
        colors,
        durations,
        zIndex,
      },
      semanticTokens: {
        colors: {
          gray: neutral,
          red,
          green,
          blue,
          fg: {
            default: { value: { _light: '{colors.gray.12}', _dark: '{colors.gray.12}' } },
            muted: { value: { _light: '{colors.gray.11}', _dark: '{colors.gray.11}' } },
            subtle: { value: { _light: '{colors.gray.10}', _dark: '{colors.gray.10}' } },
          },
          // Missing from the Park UI registry's init, but used by its global CSS
          canvas: { value: { _light: '{colors.gray.1}', _dark: '{colors.gray.1}' } },
          border: { value: { _light: '{colors.gray.4}', _dark: '{colors.gray.4}' } },
          error: { value: { _light: '{colors.red.9}', _dark: '{colors.red.9}' } },
        },
        shadows,
        radii: {
          l1: { value: '{radii.xs}' },
          l2: { value: '{radii.sm}' },
          l3: { value: '{radii.md}' },
        },
      },
    },
  },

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
  outdir: 'styled-system',
});
