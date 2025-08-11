import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // 忽略dist目录
  { ignores: ['dist'] },
  {
    // 继承js推荐的规则和ts推荐的规则
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    // 语言选项
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: prettier,
    },
    rules: {
      // 启用 React Hooks 的推荐规则，包括 useEffect 依赖项检查等
      ...reactHooks.configs.recommended.rules,

      // 关闭 TypeScript 的 any 类型检查，允许使用 any 类型
      '@typescript-eslint/no-explicit-any': 'off',

      // 关闭最大行长度限制
      'max-len': 'off',

      // 配置 Prettier 格式化规则，设置最大行宽为 120 字符
      'prettier/prettier': ['error', { printWidth: 120 }],

      // React Refresh 规则，允许导出常量，但会警告非组件导出
      'react-refresh/only-export-components': 'off',

      // 控制台输出规则，只允许使用 warn 和 error 方法，其他 console 方法会警告
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
);
