import js from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    { ignores: ['dist'] },
    {
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended,
            eslintPluginPrettierRecommended,
        ],
        files: ['**/*.{js,ts,jsx,tsx}'],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
        },
        plugins: {
            'simple-import-sort': simpleImportSort,
            'react-hooks': pluginReactHooks,
            react,
        },
        rules: {
            // Base rules
            'no-undef': 'warn',
            'no-unused-expressions': 'warn',
            semi: ['error', 'always'],
            eqeqeq: ['error', 'always'],
            curly: ['error', 'all'],
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            'prefer-const': 'warn',

            // Import sorting
            'simple-import-sort/imports': [
                'warn',
                {
                    groups: [
                        // react
                        ['^react', '^@?\\w'],
                        // alias @/
                        ['^@/'],
                        // absolute paths.
                        [
                            '^(app|pages|widgets|features|entities|shared)(/.*|$)',
                        ],
                        // relative imports
                        [
                            '^\\./(?=.*/)(?!/?$)',
                            '^\\.(?!/?$)',
                            '^\\./?$',
                            '^\\.\\.(?!/?$)',
                            '^\\.\\./?$',
                        ],
                        // not matched
                        ['^'],
                        // types
                        ['^.+\\.?(types)$'],
                        // Style imports.
                        ['.module.scss', '.styled', '^.+\\.?(css)$'],
                    ],
                },
            ],
            'import/order': 'off',

            // TypeScript rules
            '@typescript-eslint/indent': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/consistent-type-imports': 'error',

            // React rules
            'react/jsx-indent': ['warn', 4],
            'react/jsx-indent-props': ['error', 4],
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
        },
    },
);
