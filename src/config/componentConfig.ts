import ButtonComponent from '../components/plugins/ButtonComponent';
import ButtonPropertyPanel from '../components/plugins/ButtonPropertyPanel';
import ImageComponent from '../components/plugins/ImageComponent';
import ImagePropertyPanel from '../components/plugins/ImagePropertyPanel';
import TableComponent from '../components/plugins/TableComponent';
import TablePropertyPanel from '../components/plugins/TablePropertyPanel';
import TextComponent from '../components/plugins/TextComponent';
import TextPropertyPanel from '../components/plugins/TextPropertyPanel';
import { ComponentConfig, PropertyPanelConfig } from '../types/component';

// 组件配置
export const componentConfigs: ComponentConfig[] = [
  {
    key: 'text',
    title: '文本',
    icon: 'T',
    category: '基础组件',
    description: '文本显示组件',
    defaultProps: {
      content: '文本内容',
      fontSize: 14,
      color: '#000000',
      fontWeight: 'normal',
      textAlign: 'left',
    },
    component: TextComponent,
    propertyPanel: 'text-property',
  },
  {
    key: 'button',
    title: '按钮',
    icon: 'B',
    category: '基础组件',
    description: '可点击按钮组件',
    defaultProps: {
      text: '按钮',
      type: 'default',
      size: 'middle',
      disabled: false,
    },
    component: ButtonComponent,
    propertyPanel: 'button-property',
  },
  {
    key: 'image',
    title: '图片',
    icon: 'I',
    category: '媒体组件',
    description: '图片显示组件',
    defaultProps: {
      src: 'https://via.placeholder.com/120x80?text=图片',
      alt: '图片',
      fit: 'cover',
    },
    component: ImageComponent,
    propertyPanel: 'image-property',
  },
  {
    key: 'table',
    title: '表格',
    icon: '📊',
    category: '数据组件',
    description: '数据表格组件',
    defaultProps: {
      title: '数据表格',
      dataSource: [
        {
          key: '1',
          name: '张三',
          age: 32,
          address: '北京市朝阳区',
        },
        {
          key: '2',
          name: '李四',
          age: 42,
          address: '上海市浦东新区',
        },
      ],
      columns: [
        {
          title: '姓名',
          dataIndex: 'name',
          key: 'name',
        },
        {
          title: '年龄',
          dataIndex: 'age',
          key: 'age',
        },
        {
          title: '地址',
          dataIndex: 'address',
          key: 'address',
        },
      ],
    },
    component: TableComponent,
    propertyPanel: 'table-property',
  },
];

// 属性面板配置
export const propertyPanelConfigs: PropertyPanelConfig[] = [
  {
    key: 'text-property',
    title: '文本属性',
    component: TextPropertyPanel,
  },
  {
    key: 'button-property',
    title: '按钮属性',
    component: ButtonPropertyPanel,
  },
  {
    key: 'image-property',
    title: '图片属性',
    component: ImagePropertyPanel,
  },
  {
    key: 'table-property',
    title: '表格属性',
    component: TablePropertyPanel,
  },
];
