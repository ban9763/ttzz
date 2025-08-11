import { Card, Form, Input, InputNumber, Select, Space, Switch, Typography } from 'antd';
import React from 'react';
import { CanvasComponent } from '../../types/component';

const { Text } = Typography;
const { Option } = Select;

interface ButtonPropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const ButtonPropertyPanel: React.FC<ButtonPropertyPanelProps> = ({ selectedComponent, onPropertyChange }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (selectedComponent) {
      form.setFieldsValue({
        text: selectedComponent.props?.text || '按钮',
        type: selectedComponent.props?.type || 'default',
        size: selectedComponent.props?.size || 'middle',
        disabled: selectedComponent.props?.disabled || false,
        width: selectedComponent.width || 120,
        height: selectedComponent.height || 40,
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

  if (!selectedComponent) {
    return (
      <div className="empty-property">
        <Text type="secondary">请选择一个组件来编辑属性</Text>
      </div>
    );
  }

  return (
    <div className="property-panel">
      <div className="sider-header">
        <Text strong>按钮组件属性</Text>
      </div>
      <div className="property-content">
        <Form form={form} layout="vertical" size="small">
          <Card size="small" title="内容设置" style={{ marginBottom: 16 }}>
            <Form.Item label="按钮文本" name="text">
              <Input onChange={e => handleValueChange('text', e.target.value)} placeholder="请输入按钮文本" />
            </Form.Item>
          </Card>

          <Card size="small" title="样式设置" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="按钮类型" name="type">
                <Select onChange={value => handleValueChange('type', value)}>
                  <Option value="default">默认</Option>
                  <Option value="primary">主要</Option>
                  <Option value="dashed">虚线</Option>
                  <Option value="text">文本</Option>
                  <Option value="link">链接</Option>
                </Select>
              </Form.Item>

              <Form.Item label="按钮大小" name="size">
                <Select onChange={value => handleValueChange('size', value)}>
                  <Option value="large">大</Option>
                  <Option value="middle">中</Option>
                  <Option value="small">小</Option>
                </Select>
              </Form.Item>

              <Form.Item label="禁用状态" name="disabled" valuePropName="checked">
                <Switch onChange={value => handleValueChange('disabled', value)} />
              </Form.Item>
            </Space>
          </Card>

          <Card size="small" title="尺寸设置">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="宽度" name="width">
                <InputNumber
                  min={50}
                  max={400}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('width', value || 120)}
                />
              </Form.Item>

              <Form.Item label="高度" name="height">
                <InputNumber
                  min={24}
                  max={100}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('height', value || 40)}
                />
              </Form.Item>
            </Space>
          </Card>
        </Form>
      </div>
    </div>
  );
};

export default ButtonPropertyPanel;
