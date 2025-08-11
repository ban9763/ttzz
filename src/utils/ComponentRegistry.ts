import { ComponentCategory, ComponentConfig, ComponentRegistry } from '../types/component';

class ComponentRegistryImpl implements ComponentRegistry {
  private components: Map<string, ComponentConfig> = new Map();

  registerComponent(config: ComponentConfig): void {
    if (this.components.has(config.key)) {
      console.warn(`Component with key "${config.key}" already exists, overwriting...`);
    }
    this.components.set(config.key, config);
  }

  unregisterComponent(key: string): void {
    this.components.delete(key);
  }

  getComponent(key: string): ComponentConfig | undefined {
    return this.components.get(key);
  }

  getAllComponents(): ComponentConfig[] {
    return Array.from(this.components.values());
  }

  getComponentsByCategory(category: string): ComponentConfig[] {
    return this.getAllComponents().filter(component => component.category === category);
  }

  getCategories(): ComponentCategory[] {
    const categoryMap = new Map<string, ComponentConfig[]>();

    this.getAllComponents().forEach(component => {
      if (!categoryMap.has(component.category)) {
        categoryMap.set(component.category, []);
      }
      categoryMap.get(component.category)!.push(component);
    });

    return Array.from(categoryMap.entries()).map(([key, components]) => ({
      key,
      title: key,
      components,
    }));
  }

  // 批量注册组件
  registerComponents(configs: ComponentConfig[]): void {
    configs.forEach(config => this.registerComponent(config));
  }

  // 清空所有组件
  clear(): void {
    this.components.clear();
  }
}

// 创建全局实例
export const componentRegistry = new ComponentRegistryImpl();
