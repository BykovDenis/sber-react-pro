import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  { ignores: ['dist/**'] },
  {
    files: ['**/*.{ts,tsx}'],

    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2020,
      sourceType: 'module',
      parserOptions: {
        project: ['./tsconfig.app.json', './tsconfig.node.json'],
      },
    },

    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      boundaries,
    },

    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },

      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared/*' },
        { type: 'entities', pattern: 'src/entities/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'widgets', pattern: 'src/widgets/*' },
        { type: 'pages', pattern: 'src/pages/*' },
        { type: 'app', pattern: 'src/app/*' },
      ],
    },

    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...importPlugin.configs.recommended.rules,

      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            {
              from: { element: { type: 'shared' } },
              allow: [{ to: { element: { type: 'shared' } } }],
            },
            {
              from: { element: { type: 'app' } },
              allow: [
                {
                  to: {
                    element: {
                      type: ['pages', 'widgets', 'features', 'entities', 'shared']
                    }
                  }
                }
              ],
            },
            {
              from: { element: { type: 'features' } },
              allow: [{ to: { element: { type: ['shared', 'entities'] } } }],
            },
            {
              from: { element: { type: 'entities' } },
              allow: [{ to: { element: { type: 'shared' } } }],
            },
            {
              from: { element: { type: 'widgets' } },
              allow: [{ to: { element: { type: ['shared', 'features', 'entities'] } } }],
            },
            {
              from: { element: { type: 'pages' } },
              allow: [{ to: { element: { type: ['widgets', 'features', 'entities', 'shared'] } } }],
            },
          ],
        },
      ],
    },
  },
  {
    // Lesson 5 reads the previous input value from a ref during render.
    files: ['src/features/ref-examples/ui/previous-input.tsx'],
    rules: {
      'react-hooks/refs': 'off',
    },
  },
];
