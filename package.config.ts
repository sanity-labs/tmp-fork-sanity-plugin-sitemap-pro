import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',
  sideEffects: false,
  // `@sanity/client` is only imported as a type: keep resolving it from the consumer's install
  deps: {neverBundle: ['@sanity/client']},

  // Remove this block to enable strict export validation
  tsdoc: {
    rules: {
      'ae-forgotten-export': 'off',
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})
