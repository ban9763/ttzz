import { Typography } from 'antd';
import React from 'react';
import { CanvasComponent } from '../../types/component';
import { componentRegistry } from '../../utils/ComponentRegistry';
import { propertyPanelRegistry } from '../../utils/PropertyPanelRegistry';
import './index.scss';

const { Text } = Typography;

interface PropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ selectedComponent, onPropertyChange }) => {
  const renderPropertyPanel = () => {
    if (!selectedComponent) {
      return (
        <div className="empty-property">
          <Text type="secondary">请选择一个组件来编辑属性</Text>
        </div>
      );
    }

    // 获取组件配置
    const componentConfig = componentRegistry.getComponent(selectedComponent.key);
    if (!componentConfig || !componentConfig.propertyPanel) {
      return (
        <div className="empty-property">
          <Text type="secondary">该组件暂无属性面板</Text>
        </div>
      );
    }

    // 获取属性面板配置
    const propertyPanelConfig = propertyPanelRegistry.getPropertyPanel(componentConfig.propertyPanel);
    if (!propertyPanelConfig) {
      return (
        <div className="empty-property">
          <Text type="secondary">属性面板未找到</Text>
        </div>
      );
    }

    // 渲染属性面板
    const PropertyPanelComponent = propertyPanelConfig.component;
    return <PropertyPanelComponent selectedComponent={selectedComponent} onPropertyChange={onPropertyChange} />;
  };

  return (
    <div className="property-panel">
      <div className="sider-header">
        <Text strong>属性面板</Text>
      </div>
      <div className="property-content">{renderPropertyPanel()}</div>
    </div>
  );
};

export default PropertyPanel;
