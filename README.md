# TTZZ 拖拽平台 - 插拔式组件系统

这是一个基于 React + TypeScript 的可视化拖拽平台，采用插拔式组件架构，支持动态注册组件和属性面板。

## 特性

- 🧩 **插拔式组件系统** - 通过配置方式注册组件和属性面板
- 🎨 **可视化拖拽** - 支持组件的拖拽、移动、旋转等操作
- ⚙️ **属性面板** - 使用 React 列表插件方式构建的属性编辑面板
- 📦 **插件管理** - 统一的插件注册和管理机制
- 🎯 **分类管理** - 组件按分类组织，便于管理
- 🔧 **类型安全** - 完整的 TypeScript 类型定义

## 系统架构

### 核心模块

1. **组件注册器 (ComponentRegistry)** - 管理组件的注册、注销和查询
2. **属性面板注册器 (PropertyPanelRegistry)** - 管理属性面板的注册、注销和查询
3. **插件管理器 (PluginManager)** - 统一的插件生命周期管理
4. **组件渲染器 (ComponentRenderer)** - 根据配置动态渲染组件

### 类型定义

```typescript
// 组件配置
interface ComponentConfig {
  key: string;
  title: string;
  icon: string | ReactNode;
  category: string;
  description: string;
  defaultProps?: Record<string, any>;
  component: React.ComponentType<any>;
  propertyPanel?: string;
}

// 属性面板配置
interface PropertyPanelConfig {
  key: string;
  title: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
}

// 插件接口
interface Plugin {
  name: string;
  version: string;
  components?: ComponentConfig[];
  propertyPanels?: PropertyPanelConfig[];
  init?: () => void;
  destroy?: () => void;
}
```

## 使用方法

### 1. 创建组件

```typescript
// src/components/plugins/MyComponent.tsx
import React from 'react';

interface MyComponentProps {
  text?: string;
  color?: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ text = 'Hello', color = '#000' }) => {
  return (
    <div style={{ color }}>
      {text}
    </div>
  );
};

export default MyComponent;
```

### 2. 创建属性面板

```typescript
// src/components/plugins/MyComponentPropertyPanel.tsx
import React from 'react';
import { Form, Input } from 'antd';
import { CanvasComponent } from '../../types/component';

interface MyComponentPropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const MyComponentPropertyPanel: React.FC<MyComponentPropertyPanelProps> = ({
  selectedComponent,
  onPropertyChange,
}) => {
  const handleChange = (field: string, value: any) => {
    if (selectedComponent) {
      onPropertyChange(selectedComponent.id, { [field]: value });
    }
  };

  return (
    <Form layout="vertical" size="small">
      <Form.Item label="文本内容">
        <Input
          defaultValue={selectedComponent?.props?.text}
          onChange={e => handleChange('text', e.target.value)}
        />
      </Form.Item>
      <Form.Item label="文本颜色">
        <Input
          type="color"
          defaultValue={selectedComponent?.props?.color}
          onChange={e => handleChange('color', e.target.value)}
        />
      </Form.Item>
    </Form>
  );
};

export default MyComponentPropertyPanel;
```

### 3. 配置组件和属性面板

```typescript
// src/config/myComponentConfig.ts
import { ComponentConfig, PropertyPanelConfig } from '../types/component';
import MyComponent from '../components/plugins/MyComponent';
import MyComponentPropertyPanel from '../components/plugins/MyComponentPropertyPanel';

export const myComponentConfig: ComponentConfig = {
  key: 'my-component',
  title: '我的组件',
  icon: 'M',
  category: '自定义组件',
  description: '这是一个自定义组件',
  defaultProps: {
    text: 'Hello World',
    color: '#000000',
  },
  component: MyComponent,
  propertyPanel: 'my-component-property',
};

export const myPropertyPanelConfig: PropertyPanelConfig = {
  key: 'my-component-property',
  title: '我的组件属性',
  component: MyComponentPropertyPanel,
};
```

### 4. 创建插件

```typescript
// src/plugins/MyComponentPlugin.ts
import { Plugin } from '../utils/PluginManager';
import { myComponentConfig } from '../config/myComponentConfig';
import { myPropertyPanelConfig } from '../config/myComponentConfig';

export const MyComponentPlugin: Plugin = {
  name: 'my-component-plugin',
  version: '1.0.0',
  components: [myComponentConfig],
  propertyPanels: [myPropertyPanelConfig],

  init: () => {
    console.log('My Component Plugin initialized');
  },

  destroy: () => {
    console.log('My Component Plugin destroyed');
  },
};
```

### 5. 注册插件

```typescript
// src/pages/index.tsx
import { pluginManager } from '../utils/PluginManager';
import { MyComponentPlugin } from '../plugins/MyComponentPlugin';

const TTZZ = () => {
  useEffect(() => {
    // 注册插件
    pluginManager.registerPlugin(MyComponentPlugin);
  }, []);

  // ... 其他代码
};
```

## 插件开发指南

### 插件结构

```
src/plugins/
├── MyComponentPlugin.ts          # 插件定义
├── components/
│   └── MyComponent.tsx           # 组件实现
├── propertyPanels/
│   └── MyComponentPropertyPanel.tsx  # 属性面板实现
└── config/
    └── myComponentConfig.ts      # 组件配置
```

### 最佳实践

1. **组件设计**
   - 组件应该是纯函数组件
   - 支持通过 props 进行配置
   - 提供合理的默认值

2. **属性面板设计**
   - 使用 Ant Design 组件库
   - 支持实时预览
   - 提供合理的输入验证

3. **插件管理**
   - 插件应该有明确的版本号
   - 提供初始化和销毁方法
   - 避免全局状态污染

## 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 代码检查
pnpm lint

# 代码格式化
pnpm format
```

## 技术栈

- **React 18** - 用户界面框架
- **TypeScript** - 类型安全
- **Ant Design** - UI 组件库
- **SCSS** - 样式预处理
- **Vite** - 构建工具

## 许可证

MIT License
