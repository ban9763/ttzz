import { Card, Divider, Space, Typography } from 'antd';
import React from 'react';
import './index.scss';

const { Title, Text } = Typography;

interface PropertyPanelProps {
  selectedComponent: string | null;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ selectedComponent }) => {
  return (
    <div className="property-panel">
      <div className="sider-header">
        <Title level={5}>属性面板</Title>
      </div>
      <div className="property-content">
        {selectedComponent ? (
          <div>
            <Card size="small" title="基础属性">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text>组件名称</Text>
                  <input className="property-input" defaultValue="组件名称" />
                </div>
                <div>
                  <Text>宽度</Text>
                  <input className="property-input" type="number" defaultValue="200" />
                </div>
                <div>
                  <Text>高度</Text>
                  <input className="property-input" type="number" defaultValue="100" />
                </div>
              </Space>
            </Card>
            <Divider />
            <Card size="small" title="样式属性">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text>背景色</Text>
                  <input className="property-input" type="color" defaultValue="#ffffff" />
                </div>
                <div>
                  <Text>边框</Text>
                  <input className="property-input" defaultValue="1px solid #d9d9d9" />
                </div>
              </Space>
            </Card>
          </div>
        ) : (
          <div className="empty-property">
            <Text type="secondary">请选择一个组件来编辑属性</Text>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyPanel;
