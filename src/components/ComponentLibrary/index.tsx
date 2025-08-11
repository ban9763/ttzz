import { Card, Tooltip, Typography } from 'antd';
import React from 'react';
import './index.scss';

const { Title, Text } = Typography;

// 组件库数据
const componentLibrary = [
  {
    key: 'text',
    title: '文本',
    icon: 'T',
    category: '基础组件',
    description: '文本显示组件',
  },
  {
    key: 'button',
    title: '按钮',
    icon: 'B',
    category: '基础组件',
    description: '可点击按钮组件',
  },
  {
    key: 'image',
    title: '图片',
    icon: 'I',
    category: '媒体组件',
    description: '图片显示组件',
  },
];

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

    return componentContent;
  };

  return (
    <div className={`component-library ${collapsed ? 'collapsed' : ''}`}>
      {!collapsed && (
        <div className="sider-header">
          <Title level={5}>组件库</Title>
        </div>
      )}
      <div className="component-list">{componentLibrary.map(component => renderComponent(component))}</div>
    </div>
  );
};

export default ComponentLibrary;
