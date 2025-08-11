import { Card, Form, Input, InputNumber, Select, Space, Typography } from 'antd';
import React from 'react';
import { CanvasComponent } from '../../types/component';

const { Text } = Typography;
const { Option } = Select;

interface ImagePropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const ImagePropertyPanel: React.FC<ImagePropertyPanelProps> = ({ selectedComponent, onPropertyChange }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (selectedComponent) {
      form.setFieldsValue({
        src: selectedComponent.props?.src || 'https://via.placeholder.com/120x80?text=图片',
        alt: selectedComponent.props?.alt || '图片',
        fit: selectedComponent.props?.fit || 'cover',
        width: selectedComponent.width || 120,
        height: selectedComponent.height || 80,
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
        <Text strong>图片组件属性</Text>
      </div>
      <div className="property-content">
        <Form form={form} layout="vertical" size="small">
          <Card size="small" title="图片设置" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="图片地址" name="src">
                <Input onChange={e => handleValueChange('src', e.target.value)} placeholder="请输入图片地址" />
              </Form.Item>

              <Form.Item label="图片描述" name="alt">
                <Input onChange={e => handleValueChange('alt', e.target.value)} placeholder="请输入图片描述" />
              </Form.Item>

              <Form.Item label="适应方式" name="fit">
                <Select onChange={value => handleValueChange('fit', value)}>
                  <Option value="contain">包含</Option>
                  <Option value="cover">覆盖</Option>
                  <Option value="fill">填充</Option>
                  <Option value="none">无</Option>
                  <Option value="scale-down">缩放</Option>
                </Select>
              </Form.Item>
            </Space>
          </Card>

          <Card size="small" title="尺寸设置">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="宽度" name="width">
                <InputNumber
                  min={50}
                  max={800}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('width', value || 120)}
                />
              </Form.Item>

              <Form.Item label="高度" name="height">
                <InputNumber
                  min={30}
                  max={600}
                  style={{ width: '100%' }}
                  onChange={value => handleSizeChange('height', value || 80)}
                />
              </Form.Item>
            </Space>
          </Card>
        </Form>
      </div>
    </div>
  );
};

export default ImagePropertyPanel;
