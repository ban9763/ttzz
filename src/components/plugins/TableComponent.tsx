import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React from 'react';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
}

interface TableComponentProps {
  title?: string;
  dataSource?: DataType[];
  columns?: ColumnsType<DataType>;
  width?: number;
  height?: number;
}

const TableComponent: React.FC<TableComponentProps> = ({
  title = '数据表格',
  dataSource = [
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
  columns = [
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
  width = 400,
  height = 200,
}) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        padding: '8px',
        overflow: 'auto',
      }}>
      <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>{title}</div>
      <Table dataSource={dataSource} columns={columns} pagination={false} size="small" scroll={{ y: height - 60 }} />
    </div>
  );
};

export default TableComponent;
