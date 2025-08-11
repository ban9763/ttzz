import { Card, Form, Input, InputNumber, Select, Space, Typography } from 'antd';
import React from 'react';
import { CanvasComponent } from '../../types/component';

const { Text } = Typography;
const { Option } = Select;

interface TextPropertyPanelProps {
  selectedComponent: CanvasComponent | null;
  onPropertyChange: (componentId: string, props: Record<string, any>) => void;
}

const TextPropertyPanel: React.FC<TextPropertyPanelProps> = ({ selectedComponent, onPropertyChange }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (selectedComponent) {
      form.setFieldsValue({
        content: selectedComponent.props?.content || '文本内容',
        fontSize: selectedComponent.props?.fontSize || 14,
        color: selectedComponent.props?.color || '#000000',
        fontWeight: selectedComponent.props?.fontWeight || 'normal',
        textAlign: selectedComponent.props?.textAlign || 'left',
        width: selectedComponent.width || 120,
        height: selectedComponent.height || 60,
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
        <Text strong>文本组件属性</Text>
      </div>
      <div className="property-content">
        <Form form={form} layout="vertical" size="small">
          <Card size="small" title="内容设置" style={{ marginBottom: 16 }}>
            <Form.Item label="文本内容" name="content">
              <Input.TextArea
                rows={3}
                onChange={e => handleValueChange('content', e.target.value)}
                placeholder="请输入文本内容"
              />
            </Form.Item>
          </Card>

          <Card size="small" title="样式设置" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Form.Item label="字体大小" name="fontSize">
                <InputNumber
                  min={8}
                  max={72}
                  style={{ width: '100%' }}
                  onChange={value => handleValueChange('fontSize', value)}
                />
              </Form.Item>

              <Form.Item label="字体颜色" name="color">
                <Input
                  type="color"
                  style={{ width: '100%', height: 32 }}
                  onChange={e => handleValueChange('color', e.target.value)}
                />
              </Form.Item>

              <Form.Item label="字体粗细" name="fontWeight">
                <Select onChange={value => handleValueChange('fontWeight', value)}>
                  <Option value="normal">正常</Option>
                  <Option value="bold">粗体</Option>
                  <Option value="lighter">细体</Option>
                </Select>
              </Form.Item>

              <Form.Item label="对齐方式" name="textAlign">
                <Select onChange={value => handleValueChange('textAlign', value)}>
                  <Option value="left">左对齐</Option>
                  <Option value="center">居中</Option>
                  <Option value="right">右对齐</Option>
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
                  onChange={value => handleSizeChange('height', value || 60)}
                />
              </Form.Item>
            </Space>
          </Card>
        </Form>
      </div>
    </div>
  );
};

export default TextPropertyPanel;
