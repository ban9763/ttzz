import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, InputNumber, Space, Typography } from 'antd';
import React from 'react';
import { CanvasComponent } from '../../types/component';

const { Text } = Typography;

interface TablePropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const TablePropertyPanel: React.FC<TablePropertyPanelProps> = ({ selectedComponent, onPropertyChange }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (selectedComponent) {
      form.setFieldsValue({
        title: selectedComponent.props?.title || '数据表格',
        width: selectedComponent.width || 400,
        height: selectedComponent.height || 200,
      });
    }
  }, [selectedComponent, form]);

  const handleValueChange = (field: string, value: any) => {
    if (selectedComponent) {
      const newProps = {
        ...selectedComponent.props,
        [field]: value,
      };
      onPropertyChange(selectedComponent.id, newProps);
    }
  };

  const handleSizeChange = (field: 'width' | 'height', value: number) => {
    if (selectedComponent) {
      onPropertyChange(selectedComponent.id, { [field]: value });
    }
  };

  const addRow = () => {
    if (selectedComponent) {
      const currentData = selectedComponent.props?.dataSource || [];
      const newRow = {
        key: `${Date.now()}`,
        name: '新用户',
        age: 25,
        address: '新地址',
      };
      const newData = [...currentData, newRow];
      handleValueChange('dataSource', newData);
    }
  };

  const removeRow = (index: number) => {
    if (selectedComponent) {
      const currentData = selectedComponent.props?.dataSource || [];
      const newData = currentData.filter((_: any, i: number) => i !== index);
      handleValueChange('dataSource', newData);
    }
  };

  if (!selectedComponent) {
    return (
      <div className="empty-property">
        <Text type="secondary">请选择一个组件来编辑属性</Text>
      </div>
    );
  }

  const dataSource = selectedComponent.props?.dataSource || [];

  return (
    <div className="property-panel">
      <div className="sider-header">
        <Text strong>表格组件属性</Text>
      </div>
      <div className="property-content">
        <Form form={form} layout="vertical" size="small">
          <Card size="small" title="基础设置" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="表格标题" name="title">
                <Input onChange={e => handleValueChange('title', e.target.value)} placeholder="请输入表格标题" />
              </Form.Item>

              <Form.Item label="宽度" name="width">
                <InputNumber
                  min={200}
                  max={800}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('width', value || 400)}
                />
              </Form.Item>

              <Form.Item label="高度" name="height">
                <InputNumber
                  min={150}
                  max={600}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('height', value || 200)}
                />
              </Form.Item>
            </Space>
          </Card>

          <Card size="small" title="数据管理">
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>数据行数: {dataSource.length}</Text>
                <Button type="primary" size="small" icon={<PlusOutlined />} onClick={addRow}>
                  添加行
                </Button>
              </div>

              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {dataSource.map((row: any, index: number) => (
                  <div
                    key={row.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '4px 8px',
                      border: '1px solid #f0f0f0',
                      marginBottom: '4px',
                      borderRadius: '4px',
                    }}>
                    <div>
                      <Text strong>{row.name}</Text> - {row.age}岁 - {row.address}
                    </div>
                    <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={() => removeRow(index)}>
                      删除
                    </Button>
                  </div>
                ))}
              </div>
            </Space>
          </Card>
        </Form>
      </div>
    </div>
  );
};

export default TablePropertyPanel;
