import { ComponentConfig, PropertyPanelConfig } from '../types/component';
import { componentRegistry } from './ComponentRegistry';
import { propertyPanelRegistry } from './PropertyPanelRegistry';

export interface Plugin {
  name: string;
  version: string;
  components?: ComponentConfig[];
  propertyPanels?: PropertyPanelConfig[];
  init?: () => void;
  destroy?: () => void;
}

class PluginManager {
  private plugins: Map<string, Plugin> = new Map();

  // 注册插件
  registerPlugin(plugin: Plugin): void {
    if (this.plugins.has(plugin.name)) {
      console.warn(`Plugin "${plugin.name}" already exists, overwriting...`);
    }

    // 注册组件
    if (plugin.components) {
      componentRegistry.registerComponents(plugin.components);
    }

    // 注册属性面板
    if (plugin.propertyPanels) {
      propertyPanelRegistry.registerPropertyPanels(plugin.propertyPanels);
    }

    // 执行插件初始化
    if (plugin.init) {
      plugin.init();
    }

    this.plugins.set(plugin.name, plugin);
    console.log(`Plugin "${plugin.name}" registered successfully`);
  }

  // 注销插件
  unregisterPlugin(pluginName: string): void {
    const plugin = this.plugins.get(pluginName);
    if (!plugin) {
      console.warn(`Plugin "${pluginName}" not found`);
      return;
    }

    // 执行插件销毁
    if (plugin.destroy) {
      plugin.destroy();
    }

    // 注销组件
    if (plugin.components) {
      plugin.components.forEach(component => {
        componentRegistry.unregisterComponent(component.key);
      });
    }

    // 注销属性面板
    if (plugin.propertyPanels) {
      plugin.propertyPanels.forEach(panel => {
        propertyPanelRegistry.unregisterPropertyPanel(panel.key);
      });
    }

    this.plugins.delete(pluginName);
    console.log(`Plugin "${pluginName}" unregistered successfully`);
  }

  // 获取插件
  getPlugin(pluginName: string): Plugin | undefined {
    return this.plugins.get(pluginName);
  }

  // 获取所有插件
  getAllPlugins(): Plugin[] {
    return Array.from(this.plugins.values());
  }

  // 获取插件名称列表
  getPluginNames(): string[] {
    return Array.from(this.plugins.keys());
  }

  // 清空所有插件
  clear(): void {
    this.plugins.forEach((_, name) => {
      this.unregisterPlugin(name);
    });
  }
}

// 创建全局实例
export const pluginManager = new PluginManager();
