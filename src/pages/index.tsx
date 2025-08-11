import {
  AppstoreOutlined,
  BellOutlined,
  CopyOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  QuestionCircleOutlined,
  RedoOutlined,
  SaveOutlined,
  SettingOutlined,
  UndoOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Badge, Button, Card, Divider, Dropdown, Layout, message, Space, Tooltip, Typography } from 'antd';
import React, { useState } from 'react';
import './index.scss';

const { Header, Sider, Content, Footer } = Layout;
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
  {
    key: 'input',
    title: '输入框',
    icon: 'I',
    category: '表单组件',
    description: '文本输入组件',
  },
  {
    key: 'select',
    title: '选择器',
    icon: 'S',
    category: '表单组件',
    description: '下拉选择组件',
  },
  {
    key: 'table',
    title: '表格',
    icon: 'T',
    category: '数据组件',
    description: '数据表格组件',
  },
  {
    key: 'chart',
    title: '图表',
    icon: 'C',
    category: '数据组件',
    description: '数据可视化图表',
  },
];

const TTZZ = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [canvasComponents, setCanvasComponents] = useState<any[]>([]);
  const [collapsed, setCollapsed] = useState(false);

  // 处理组件拖拽
  const handleDragStart = (e: React.DragEvent, component: any) => {
    e.dataTransfer.setData('component', JSON.stringify(component));
  };

  // 处理画布拖拽
  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentData = JSON.parse(e.dataTransfer.getData('component'));
    const newComponent = {
      ...componentData,
      id: `${componentData.key}_${Date.now()}`,
      x: e.clientX - 200, // 减去左侧边栏宽度
      y: e.clientY - 64, // 减去顶部导航高度
    };
    setCanvasComponents([...canvasComponents, newComponent]);
    message.success(`已添加 ${componentData.title} 组件`);
  };

  const handleCanvasDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // 处理组件选择
  const handleComponentClick = (componentId: string) => {
    setSelectedComponent(componentId);
  };

  // 用户菜单
  const userMenuItems = [
    {
      key: 'profile',
      label: '个人资料',
      icon: <UserOutlined />,
    },
    {
      key: 'settings',
      label: '设置',
      icon: <SettingOutlined />,
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      label: '退出登录',
    },
  ];

  return (
    <Layout className="drag-platform">
      {/* 顶部导航栏 */}
      <Header className="platform-header">
        <div className="header-left">
          <Title level={4} style={{ color: '#fff', margin: 0 }}>
            TTZZ 拖拽平台
          </Title>
        </div>
        <div className="header-right">
          <Space>
            <Tooltip title="帮助">
              <Button type="text" icon={<QuestionCircleOutlined />} />
            </Tooltip>
            <Badge count={3}>
              <Button type="text" icon={<BellOutlined />} />
            </Badge>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Avatar icon={<UserOutlined />} />
            </Dropdown>
          </Space>
        </div>
      </Header>

      <Layout>
        {/* 左侧组件库 */}
        <Sider width={250} collapsible collapsed={collapsed} onCollapse={setCollapsed} className="component-sider">
          <div className="sider-header">
            <Title level={5}>组件库</Title>
          </div>
          <div className="component-list">
            {componentLibrary.map(component => (
              <Card
                key={component.key}
                size="small"
                className="component-item"
                draggable
                onDragStart={e => handleDragStart(e, component)}>
                <div className="component-content">
                  <div className="component-icon">{component.icon}</div>
                  <div className="component-info">
                    <Text strong>{component.title}</Text>
                    <Text type="secondary" className="component-desc">
                      {component.description}
                    </Text>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Sider>

        {/* 中间画布区域 */}
        <Content className="canvas-container">
          <div className="canvas-area" onDrop={handleCanvasDrop} onDragOver={handleCanvasDragOver}>
            {canvasComponents.length === 0 ? (
              <div className="empty-canvas">
                <AppstoreOutlined style={{ fontSize: 48, color: '#d9d9d9' }} />
                <Text type="secondary">拖拽组件到此处开始设计</Text>
              </div>
            ) : (
              <div className="canvas-content">
                {canvasComponents.map(component => (
                  <div
                    key={component.id}
                    className={`canvas-component ${selectedComponent === component.id ? 'selected' : ''}`}
                    style={{
                      left: component.x,
                      top: component.y,
                    }}
                    onClick={() => handleComponentClick(component.id)}>
                    <div className="component-header">
                      <Text>{component.title}</Text>
                      <Button
                        type="text"
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={e => {
                          e.stopPropagation();
                          setCanvasComponents(canvasComponents.filter(c => c.id !== component.id));
                          if (selectedComponent === component.id) {
                            setSelectedComponent(null);
                          }
                        }}
                      />
                    </div>
                    <div className="component-preview">
                      {component.key === 'text' && <div>示例文本</div>}
                      {component.key === 'button' && <Button>按钮</Button>}
                      {component.key === 'image' && <div className="image-placeholder">图片</div>}
                      {component.key === 'input' && <input placeholder="输入框" />}
                      {component.key === 'select' && (
                        <select>
                          <option>选择器</option>
                        </select>
                      )}
                      {component.key === 'table' && <div className="table-placeholder">表格</div>}
                      {component.key === 'chart' && <div className="chart-placeholder">图表</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Content>

        {/* 右侧属性面板 */}
        <Sider width={300} className="property-sider">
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
        </Sider>
      </Layout>

      {/* 底部工具栏 */}
      <Footer className="platform-footer">
        <div className="footer-toolbar">
          <Space>
            <Button icon={<UndoOutlined />} disabled>
              撤销
            </Button>
            <Button icon={<RedoOutlined />} disabled>
              重做
            </Button>
            <Divider type="vertical" />
            <Button icon={<CopyOutlined />} disabled={!selectedComponent}>
              复制
            </Button>
            <Button icon={<DeleteOutlined />} disabled={!selectedComponent}>
              删除
            </Button>
          </Space>
          <Space>
            <Button icon={<EyeOutlined />}>预览</Button>
            <Button icon={<SaveOutlined />} type="primary">
              保存
            </Button>
            <Button icon={<PlayCircleOutlined />} type="primary">
              发布
            </Button>
          </Space>
        </div>
      </Footer>
    </Layout>
  );
};

export default TTZZ;
