import { react } from '@konnectere/eslint-config';

export default [
  {
    ignores: [
      'dist',
      'dist-remote',
      'dist-e2e',
      'coverage',
      'node_modules',
      'playwright-report',
      'test-results',
    ],
  },
  ...react,
  {
    files: ['*.config.{js,ts}', 'scripts/**/*.mjs'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly' } },
    rules: { 'no-console': 'off' },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[value=/^#[0-9a-fA-F]{3,8}$/]',
          message: 'Colores hardcodeados prohibidos: usar tokens semánticos.',
        },
      ],
    },
  },
];
