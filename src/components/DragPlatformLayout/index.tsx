import { BellOutlined, QuestionCircleOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Badge, Button, Dropdown, Layout, Space, Tooltip, Typography } from 'antd';
import React, { ReactNode } from 'react';
import './index.scss';

const { Header, Sider, Content, Footer } = Layout;
const { Title } = Typography;

interface DragPlatformLayoutProps {
  // 左侧组件库内容
  componentSiderContent: ReactNode;
  // 中间画布内容
  canvasContent: ReactNode;
  // 右侧属性面板内容
  propertySiderContent: ReactNode;
  // 底部工具栏内容
  footerContent: ReactNode;
  // 左侧边栏是否折叠
  collapsed?: boolean;
  // 左侧边栏折叠回调
  onCollapse?: (collapsed: boolean) => void;
  // 平台标题
  platformTitle?: string;
  // 用户菜单项
  userMenuItems?: any[];
  // 通知数量
  notificationCount?: number;
}

const DragPlatformLayout: React.FC<DragPlatformLayoutProps> = ({
  componentSiderContent,
  canvasContent,
  propertySiderContent,
  footerContent,
  collapsed = false,
  onCollapse,
  platformTitle = 'TTZZ 拖拽平台',
  userMenuItems = [],
  notificationCount = 0,
}) => {
  // 默认用户菜单
  const defaultUserMenuItems = [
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

  const menuItems = userMenuItems.length > 0 ? userMenuItems : defaultUserMenuItems;

  return (
    <Layout className="drag-platform">
      {/* 顶部导航栏 */}
      <Header className="platform-header">
        <div className="header-left">
          <Title level={4} style={{ color: '#fff', margin: 0 }}>
            {platformTitle}
          </Title>
        </div>
        <div className="header-right">
          <Space>
            <Tooltip title="帮助">
              <Button type="text" icon={<QuestionCircleOutlined />} />
            </Tooltip>
            <Badge count={notificationCount}>
              <Button type="text" icon={<BellOutlined />} />
            </Badge>
            <Dropdown menu={{ items: menuItems }} placement="bottomRight">
              <Avatar icon={<UserOutlined />} />
            </Dropdown>
          </Space>
        </div>
      </Header>

      <Layout>
        {/* 左侧组件库 */}
        <Sider width={250} collapsible collapsed={collapsed} onCollapse={onCollapse} className="component-sider">
          {componentSiderContent}
        </Sider>

        {/* 中间画布区域 */}
        <Content className="canvas-container">{canvasContent}</Content>

        {/* 右侧属性面板 */}
        <Sider width={300} className="property-sider">
          {propertySiderContent}
        </Sider>
      </Layout>

      {/* 底部工具栏 */}
      <Footer className="platform-footer">
        <div className="footer-toolbar">{footerContent}</div>
      </Footer>
    </Layout>
  );
};

export default DragPlatformLayout;
