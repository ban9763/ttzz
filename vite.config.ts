import reactSwc from '@vitejs/plugin-react-swc';
import { readFileSync } from 'fs';
import path from 'path';
import type { UserConfig } from 'vite';
import { defineConfig } from 'vite';
import viteCompression from 'vite-plugin-compression';
import { createHtmlPlugin } from 'vite-plugin-html';

// 读取changeEnv.js中的值
const getBaseUrl = (path: string, key: string, defaultValue: string = '') => {
  try {
    const changeEnvContent = readFileSync(path, 'utf-8');
    const baseUrlMatch = changeEnvContent.match(new RegExp(`${key}:\\s*['"]([^'"]+)['"]`));
    return baseUrlMatch?.length ? baseUrlMatch[1] : defaultValue;
  } catch (error) {
    console.error(`读取${path}失败:`, error);
    return defaultValue;
  }
};

const packageJson = JSON.parse(readFileSync('./package.json', 'utf-8'));
const { version, date } = packageJson;

export default defineConfig((env): UserConfig => {
  const { mode } = env;
  const mode_env = mode === 'development' ? 'development_' : '';
  const VITE_APP_BASE_URL = getBaseUrl(
    `./public/${mode_env}change_env.js`,
    'VITE_APP_BASE_URL',
    'http://192.168.61.223:30039',
  );
  const VITE_APP_API = getBaseUrl(`./public/${mode_env}change_env.js`, 'VITE_APP_API', 'apiTest');

  return {
    plugins: [
      reactSwc(),
      // index.html注入变量
      createHtmlPlugin({ inject: { data: { version, mode } } }),
      // 使用Gzip/Brotli压缩
      viteCompression({
        verbose: true,
        disable: false,
        threshold: 10240,
        algorithm: 'gzip', // gzip | brotliCompress
        ext: '.gz', // .gz | .br
      }),
    ],
    // 构建配置
    build: {
      chunkSizeWarningLimit: 1200,
      // 启用代码最小化
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: mode === 'production', // 在生产环境下移除console
          drop_debugger: mode === 'production',
        },
      },
      rollupOptions: {
        output: {
          // 对代码分割后的chunk自定义命名
          chunkFileNames: `js/[name]-[hash]-v${version}.js`,
          entryFileNames: `js/[name]-[hash]-v${version}.js`,
          assetFileNames: (assetInfo: { name?: string }) => {
            if (!assetInfo.name) return `assets/[name]-[hash]-v${version}[extname]`;
            const info = assetInfo.name.split('.');
            let extType = info[info.length - 1];
            if (/\.(css)$/i.test(assetInfo.name)) {
              extType = 'css';
            } else if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)$/i.test(assetInfo.name)) {
              extType = 'media';
            } else if (/\.(png|jpe?g|gif|svg|bmp|webp)$/i.test(assetInfo.name)) {
              extType = 'images';
            } else if (/\.(woff2?|eot|ttf|otf)$/i.test(assetInfo.name)) {
              extType = 'fonts';
            }
            return `${extType}/[name]-[hash]-v${version}[extname]`;
          },

          // 代码分割配置
          manualChunks: {
            'react-vendor': ['react', 'react-router', 'react-dom', 'react-router-dom', 'react-error-boundary'],
            'antd-core': ['antd'],
            'antd-icons': ['@ant-design/icons'],
            // 将第三方库分离
            vendors: ['axios', 'nprogress', 'file-saver', 'jszip', 'dayjs', 'zustand'],
          },
        },
      },
      sourcemap: false,
      target: 'es2018',
      // 启用CSS代码分割
      cssCodeSplit: true,
      // 配置预加载
      assetsInlineLimit: 4096,
    },
    server: {
      // 关闭热更新，一般用于后端自测
      hmr: !mode.includes('static'),
      host: '192.168.100.202',
      proxy: {
        '/uamservice': {
          target: VITE_APP_BASE_URL,
          changeOrigin: true,
          rewrite: (path: string) => path.replace(/^\/uamservice/, VITE_APP_API),
        },
      },
    },
    //路径别名配置如下
    resolve: {
      alias: {
        '@': path.resolve('./src'), // 用@代替src
        '#': path.resolve('./src/types'),
      },
    },
  };
});
