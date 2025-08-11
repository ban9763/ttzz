# 生产设备智慧运维管理系统

## 项目简介

这是一个基于 React + TypeScript + Vite 构建的生产设备智慧运维管理系统，用于实现设备运维的智能化管理。

## 技术栈

- 前端框架：React 18
- 开发语言：TypeScript
- 构建工具：Vite 6
- UI 组件库：Ant Design 5
- 状态管理：Zustand
- 路由管理：React Router 7
- 图表库：ECharts 5
- HTTP 客户端：Axios
- 代码规范：ESLint + Prettier
- Git 提交规范：Husky + Commitlint

## 开发环境配置

1. 环境要求：

    - Node.js
    - pnpm 包管理器

2. 安装依赖：

```bash
pnpm install
```

3. 启动开发服务器：

```bash
pnpm dev
```

4. 构建生产版本：

```bash
pnpm build
```

## 项目特性

1. 完整的 TypeScript 支持
2. 现代化的开发工具链
3. 严格的代码规范和格式化
4. 自动化的 Git 提交检查
5. 优化的构建配置

## 环境变量说明

- VITE_LOCAL_TEST = true: 开发环境配置，放开所有权限
- VITE_USE_MOCK = true: 是否开启mock
- VITE_MAX_REQUEST_NUMBER = 6: 最大并行请求数量，默认为6
- 其他环境变量配置请参考 `.env` 文件

## CI/CD 说明

项目采用本地打包上传的方式进行持续集成和部署。

## 项目结构

```
├── src/                # 源代码目录
├── public/            # 静态资源
├── dist/              # 构建输出目录
├── .vscode/          # VS Code 配置
├── .husky/           # Git hooks 配置
├── vite.config.ts    # Vite 配置
├── tsconfig.json     # TypeScript 配置
└── package.json      # 项目依赖配置
```

## 开发规范

1. 代码风格遵循 ESLint 和 Prettier 配置
2. Git 提交信息需要符合 Conventional Commits 规范
3. 使用 TypeScript 进行类型检查
4. 组件开发遵循 React 最佳实践

## 构建和部署

1. 本地开发：`pnpm dev`
2. 测试环境开发：`pnpm test`
3. 静态地址构建(提供给后端调式，已关闭热更新)：`pnpm static`
4. 构建生产版本：`pnpm build`
5. 预览构建结果：`pnpm preview`
6. ts测试构建：`pnpm tsc`

## 版本管理

- 使用 `pnpm version:patch` 更新补丁版本
- 使用 `pnpm version:minor` 更新次要版本
- 使用 `pnpm version:major` 更新主要版本
