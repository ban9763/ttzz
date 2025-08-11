import { ReactNode } from 'react';

// 组件配置接口
export interface ComponentConfig {
  key: string;
  title: string;
  icon: string | ReactNode;
  category: string;
  description: string;
  defaultProps?: Record<string, any>;
  component: React.ComponentType<any>;
  propertyPanel?: string; // 对应的属性面板key
}

// 属性面板配置接口
export interface PropertyPanelConfig {
  key: string;
  title: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
}

// 组件实例接口
export interface CanvasComponent {
  id: string;
  key: string;
  title: string;
  x: number;
  y: number;
  rotation?: number;
  props?: Record<string, any>;
  width?: number;
  height?: number;
}

// 组件分类接口
export interface ComponentCategory {
  key: string;
  title: string;
  components: ComponentConfig[];
}

// 注册器接口
export interface ComponentRegistry {
  registerComponent(config: ComponentConfig): void;
  unregisterComponent(key: string): void;
  getComponent(key: string): ComponentConfig | undefined;
  getAllComponents(): ComponentConfig[];
  getComponentsByCategory(category: string): ComponentConfig[];
  getCategories(): ComponentCategory[];
}

export interface PropertyPanelRegistry {
  registerPropertyPanel(config: PropertyPanelConfig): void;
  unregisterPropertyPanel(key: string): void;
  getPropertyPanel(key: string): PropertyPanelConfig | undefined;
  getAllPropertyPanels(): PropertyPanelConfig[];
}
