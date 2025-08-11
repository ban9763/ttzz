import {
  BorderOutlined,
  CopyOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  RedoOutlined,
  RotateRightOutlined,
  SaveOutlined,
  UndoOutlined,
} from '@ant-design/icons';
import { Button, Divider, Space } from 'antd';
import React from 'react';

interface ToolbarProps {
  selectedComponent: string | null;
  onUndo?: () => void;
  onRedo?: () => void;
  onCopy?: () => void;
  onDeleteAll?: () => void;
  onRotate?: () => void;
  onPreview?: () => void;
  onSave?: () => void;
  onPublish?: () => void;
  showGrid?: boolean;
  onToggleGrid?: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  selectedComponent,
  onUndo,
  onRedo,
  onCopy,
  onDeleteAll,
  onRotate,
  onPreview,
  onSave,
  onPublish,
  showGrid = false,
  onToggleGrid,
}) => {
  return (
    <div className="toolbar">
      <Space>
        <Button icon={<UndoOutlined />} disabled onClick={onUndo}>
          撤销
        </Button>
        <Button icon={<RedoOutlined />} disabled onClick={onRedo}>
          重做
        </Button>
        <Divider type="vertical" />
        <Button icon={<CopyOutlined />} disabled={!selectedComponent} onClick={onCopy}>
          复制
        </Button>
        <Button icon={<DeleteOutlined />} onClick={onDeleteAll}>
          删除全部
        </Button>
        <Button icon={<RotateRightOutlined />} disabled={!selectedComponent} onClick={onRotate}>
          旋转
        </Button>
        <Divider type="vertical" />
        <Button icon={<BorderOutlined />} type={showGrid ? 'primary' : 'default'} onClick={onToggleGrid}>
          栅格对齐
        </Button>
      </Space>
      <Space>
        <Button icon={<EyeOutlined />} onClick={onPreview}>
          预览
        </Button>
        <Button icon={<SaveOutlined />} type="primary" onClick={onSave}>
          保存
        </Button>
        <Button icon={<PlayCircleOutlined />} type="primary" onClick={onPublish}>
          发布
        </Button>
      </Space>
    </div>
  );
};

export default Toolbar;
