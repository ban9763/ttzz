import { componentConfigs, propertyPanelConfigs } from '../config/componentConfig';
import { Plugin } from '../utils/PluginManager';

// 基础组件插件
export const BasicComponentsPlugin: Plugin = {
  name: 'basic-components',
  version: '1.0.0',
  components: componentConfigs,
  propertyPanels: propertyPanelConfigs,

  init: () => {
    console.log('Basic Components Plugin initialized');
  },

  destroy: () => {
    console.log('Basic Components Plugin destroyed');
  },
};
