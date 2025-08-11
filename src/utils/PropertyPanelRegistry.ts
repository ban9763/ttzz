import { PropertyPanelConfig, PropertyPanelRegistry } from '../types/component';

class PropertyPanelRegistryImpl implements PropertyPanelRegistry {
  private propertyPanels: Map<string, PropertyPanelConfig> = new Map();

  registerPropertyPanel(config: PropertyPanelConfig): void {
    if (this.propertyPanels.has(config.key)) {
      console.warn(`Property panel with key "${config.key}" already exists, overwriting...`);
    }
    this.propertyPanels.set(config.key, config);
  }

  unregisterPropertyPanel(key: string): void {
    this.propertyPanels.delete(key);
  }

  getPropertyPanel(key: string): PropertyPanelConfig | undefined {
    return this.propertyPanels.get(key);
  }

  getAllPropertyPanels(): PropertyPanelConfig[] {
    return Array.from(this.propertyPanels.values());
  }

  // 批量注册属性面板
  registerPropertyPanels(configs: PropertyPanelConfig[]): void {
    configs.forEach(config => this.registerPropertyPanel(config));
  }

  // 清空所有属性面板
  clear(): void {
    this.propertyPanels.clear();
  }
}

// 创建全局实例
export const propertyPanelRegistry = new PropertyPanelRegistryImpl();
