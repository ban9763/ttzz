import React from 'react';
import { CanvasComponent } from '../types/component';
import { componentRegistry } from './ComponentRegistry';

interface ComponentRendererProps {
  component: CanvasComponent;
}

const ComponentRenderer: React.FC<ComponentRendererProps> = ({ component }) => {
  // 处理测试组件
  if (component.key.startsWith('test-')) {
    return (
      <div
        style={{
          width: component.width || 120,
          height: component.height || 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px',
          border: '1px dashed #d9d9d9',
          borderRadius: '4px',
          background: '#fafafa',
        }}>
        <span style={{ fontSize: '12px', color: '#999' }}>{component.title}</span>
      </div>
    );
  }

  const componentConfig = componentRegistry.getComponent(component.key);

  if (!componentConfig) {
    console.warn(`Component with key "${component.key}" not found`);
    return <div style={{ padding: '8px', color: '#999', fontSize: '12px' }}>组件未找到: {component.key}</div>;
  }

  const Component = componentConfig.component;
  const mergedProps = {
    ...componentConfig.defaultProps,
    ...component.props,
    width: component.width,
    height: component.height,
  };

  return <Component {...mergedProps} />;
};

export default ComponentRenderer;
