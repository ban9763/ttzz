import { Card, Collapse, Tooltip, Typography } from 'antd';
import React from 'react';
import { componentRegistry } from '../../utils/ComponentRegistry';
import './index.scss';

const { Title, Text } = Typography;
const { Panel } = Collapse;

interface ComponentLibraryProps {
  onDragStart?: (e: React.DragEvent, component: any) => void;
  collapsed?: boolean;
}

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onDragStart, collapsed = false }) => {
  const handleDragStart = (e: React.DragEvent, component: any) => {
    if (onDragStart) {
      onDragStart(e, component);
    }
  };

  const renderComponent = (component: any) => {
    const componentContent = (
      <Card size="small" className="component-item" draggable onDragStart={e => handleDragStart(e, component)}>
        <div className="component-content">
          <div className="component-icon">{component.icon}</div>
          {!collapsed && (
            <div className="component-info">
              <Text strong>{component.title}</Text>
              <Text type="secondary" className="component-desc">
                {component.description}
              </Text>
            </div>
          )}
        </div>
      </Card>
    );

    // 折叠状态下显示工具提示
    if (collapsed) {
      return (
        <Tooltip key={component.key} title={`${component.title} - ${component.description}`} placement="right">
          {componentContent}
        </Tooltip>
      );
    }

    return <React.Fragment key={component.key}>{componentContent}</React.Fragment>;
  };

  const renderCategory = (category: any) => {
    if (collapsed) {
      return (
        <div key={category.key} className="category-collapsed">
          {category.components.map((component: any) => renderComponent(component))}
        </div>
      );
    }

    return (
      <Panel header={category.title} key={category.key} className="category-panel">
        <div className="category-components">
          {category.components.map((component: any) => renderComponent(component))}
        </div>
      </Panel>
    );
  };

  const categories = componentRegistry.getCategories();

  // 临时添加测试组件
  const testComponents = [
    {
      key: 'test-text',
      title: '测试文本',
      icon: 'T',
      category: '测试组件',
      description: '测试文本组件',
    },
    {
      key: 'test-button',
      title: '测试按钮',
      icon: 'B',
      category: '测试组件',
      description: '测试按钮组件',
    },
  ];

  const testCategories = [
    {
      key: 'test',
      title: '测试组件',
      components: testComponents,
    },
  ];

  // 如果没有组件，显示测试组件
  if (categories.length === 0) {
    return (
      <div className={`component-library ${collapsed ? 'collapsed' : ''}`}>
        {!collapsed && (
          <div className="sider-header">
            <Title level={5}>组件库 (测试模式)</Title>
          </div>
        )}
        <div className="component-list">
          <Collapse defaultActiveKey={testCategories.map(cat => cat.key)} ghost>
            {testCategories.map(category => renderCategory(category))}
          </Collapse>
        </div>
      </div>
    );
  }

  return (
    <div className={`component-library ${collapsed ? 'collapsed' : ''}`}>
      {!collapsed && (
        <div className="sider-header">
          <Title level={5}>组件库</Title>
        </div>
      )}
      <div className="component-list">
        {collapsed ? (
          categories.map(category => renderCategory(category))
        ) : (
          <Collapse defaultActiveKey={categories.map(cat => cat.key)} ghost>
            {categories.map(category => renderCategory(category))}
          </Collapse>
        )}
      </div>
    </div>
  );
};

export default ComponentLibrary;
