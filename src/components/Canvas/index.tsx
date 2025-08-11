import { AppstoreOutlined, DeleteOutlined, RotateRightOutlined } from '@ant-design/icons';
import { Button, Dropdown, Typography } from 'antd';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './index.scss';

const { Text } = Typography;

interface CanvasComponent {
  id: string;
  key: string;
  title: string;
  x: number;
  y: number;
  rotation?: number;
}

interface CanvasProps {
  components: CanvasComponent[];
  selectedComponent: string | null;
  onDrop?: (componentData: any, x: number, y: number) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onComponentClick?: (componentId: string) => void;
  onComponentDelete?: (componentId: string) => void;
  onComponentMove?: (componentId: string, x: number, y: number) => void;
  onComponentRotate?: (componentId: string, rotation: number) => void;
  collapsed?: boolean;
  showGrid?: boolean; // 是否显示栅格
  gridSize?: number; // 栅格大小
}

const Canvas: React.FC<CanvasProps> = ({
  components,
  selectedComponent,
  onDrop,
  onDragOver,
  onComponentClick,
  onComponentDelete,
  onComponentMove,
  onComponentRotate,
  showGrid = false,
  gridSize = 20,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggedComponent, setDraggedComponent] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState(false);
  const [rotateStartAngle, setRotateStartAngle] = useState(0);

  // 添加全局鼠标事件监听
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isRotating) {
        handleRotateDrag(e);
      }
    };

    const handleGlobalMouseUp = () => {
      if (isRotating) {
        handleRotateEnd();
      }
    };

    if (isRotating) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isRotating, draggedComponent, rotateStartAngle, components, onComponentRotate]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (canvasRef.current && onDrop) {
      // 获取画布相对于视口的位置
      const canvasRect = canvasRef.current.getBoundingClientRect();

      // 计算相对于画布的位置
      let relativeX = e.clientX - canvasRect.left;
      let relativeY = e.clientY - canvasRect.top;

      // 如果开启栅格，进行栅格对齐
      if (showGrid) {
        relativeX = Math.round(relativeX / gridSize) * gridSize;
        relativeY = Math.round(relativeY / gridSize) * gridSize;
      }

      // 解析组件数据
      const componentData = JSON.parse(e.dataTransfer.getData('component'));

      // 调用回调函数，传递组件数据和位置信息
      onDrop(componentData, relativeX, relativeY);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
    if (onDragOver) {
      onDragOver(e);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  // 处理组件拖拽开始
  const handleComponentDragStart = useCallback(
    (e: React.DragEvent, component: CanvasComponent) => {
      e.stopPropagation();

      // 拖拽时自动选中组件
      if (onComponentClick) {
        onComponentClick(component.id);
      }

      try {
        // 创建透明的拖拽图像来去除残影
        const dragImage = new Image();
        dragImage.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=';
        e.dataTransfer.setDragImage(dragImage, 0, 0);
      } catch (error) {
        // 如果设置拖拽图像失败，使用默认行为
        console.log('使用默认拖拽行为');
      }

      // 设置拖拽数据
      e.dataTransfer.setData('text/plain', '');
      e.dataTransfer.effectAllowed = 'move';

      setDraggedComponent(component.id);

      if (!canvasRef.current) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();

      // 计算鼠标相对于组件当前位置的偏移量
      const mouseX = e.clientX - canvasRect.left;
      const mouseY = e.clientY - canvasRect.top;

      setDragOffset({
        x: mouseX - component.x,
        y: mouseY - component.y,
      });
    },
    [onComponentClick],
  );

  // 处理组件拖拽结束
  const handleComponentDragEnd = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDraggedComponent(null);
  }, []);

  // 处理组件拖拽移动
  const handleComponentDrag = useCallback(
    (e: React.DragEvent) => {
      if (!draggedComponent || !canvasRef.current || !onComponentMove) return;

      e.preventDefault();

      const canvasRect = canvasRef.current.getBoundingClientRect();

      // 计算新位置
      let newX = e.clientX - canvasRect.left - dragOffset.x;
      let newY = e.clientY - canvasRect.top - dragOffset.y;

      // 如果开启栅格，进行栅格对齐
      if (showGrid) {
        newX = Math.round(newX / gridSize) * gridSize;
        newY = Math.round(newY / gridSize) * gridSize;
      }

      // 立即更新组件位置
      onComponentMove(draggedComponent, newX, newY);
    },
    [draggedComponent, dragOffset, onComponentMove, showGrid, gridSize],
  );

  const handleComponentClick = useCallback(
    (componentId: string) => {
      if (onComponentClick) {
        onComponentClick(componentId);
      }
    },
    [onComponentClick],
  );

  // 处理组件旋转
  const handleRotate = (componentId: string, increment: number = 90) => {
    if (!onComponentRotate) return;

    const component = components.find(c => c.id === componentId);
    if (!component) return;

    const currentRotation = component.rotation || 0;
    const newRotation = (currentRotation + increment) % 360;

    onComponentRotate(componentId, newRotation);
  };

  // 计算两点之间的角度
  const calculateAngle = (centerX: number, centerY: number, pointX: number, pointY: number) => {
    const deltaX = pointX - centerX;
    const deltaY = pointY - centerY;
    return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
  };

  // 处理旋转控制点拖拽开始
  const handleRotateStart = useCallback((e: React.MouseEvent, component: CanvasComponent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsRotating(true);
    setDraggedComponent(component.id);

    if (!canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    // 计算组件中心点（考虑组件的实际尺寸）
    const componentCenterX = component.x + 60; // 假设组件宽度120px
    const componentCenterY = component.y + 30; // 假设组件高度60px

    const mouseX = e.clientX - canvasRect.left;
    const mouseY = e.clientY - canvasRect.top;

    const startAngle = calculateAngle(componentCenterX, componentCenterY, mouseX, mouseY);
    setRotateStartAngle(startAngle);
  }, []);

  // 处理旋转控制点拖拽
  const handleRotateDrag = (e: MouseEvent) => {
    if (!isRotating || !draggedComponent || !canvasRef.current || !onComponentRotate) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const component = components.find(c => c.id === draggedComponent);
    if (!component) return;

    // 计算组件中心点
    const componentCenterX = component.x + 60;
    const componentCenterY = component.y + 30;

    const mouseX = e.clientX - canvasRect.left;
    const mouseY = e.clientY - canvasRect.top;

    const currentAngle = calculateAngle(componentCenterX, componentCenterY, mouseX, mouseY);
    const angleDiff = currentAngle - rotateStartAngle;

    const currentRotation = component.rotation || 0;
    const newRotation = (currentRotation + angleDiff) % 360;

    // 立即更新旋转角度
    onComponentRotate(draggedComponent, newRotation);
    setRotateStartAngle(currentAngle);
  };

  // 处理旋转控制点拖拽结束
  const handleRotateEnd = () => {
    setIsRotating(false);
    setDraggedComponent(null);
  };

  const renderComponentPreview = (component: CanvasComponent) => {
    switch (component.key) {
      case 'text':
        return <div>示例文本</div>;
      case 'button':
        return <Button>按钮</Button>;
      case 'image':
        return <div className="image-placeholder">图片</div>;
      case 'input':
        return <input placeholder="输入框" />;
      case 'select':
        return (
          <select>
            <option>选择器</option>
          </select>
        );
      case 'table':
        return <div className="table-placeholder">表格</div>;
      case 'chart':
        return <div className="chart-placeholder">图表</div>;
      default:
        return <div>未知组件</div>;
    }
  };

  // 右键菜单
  const getContextMenu = (componentId: string) => {
    return {
      items: [
        {
          key: 'rotate-90',
          label: '顺时针旋转90°',
          icon: <RotateRightOutlined />,
          onClick: () => handleRotate(componentId, 90),
        },
        {
          key: 'rotate-180',
          label: '旋转180°',
          icon: <RotateRightOutlined />,
          onClick: () => handleRotate(componentId, 180),
        },
        {
          key: 'rotate-270',
          label: '逆时针旋转90°',
          icon: <RotateRightOutlined />,
          onClick: () => handleRotate(componentId, -90),
        },
        {
          type: 'divider' as const,
        },
        {
          key: 'delete',
          label: '删除',
          icon: <DeleteOutlined />,
          danger: true,
          onClick: () => onComponentDelete?.(componentId),
        },
      ],
    };
  };

  // 处理画布点击，取消组件选中
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      // 如果点击的是画布本身（不是组件），则取消选中
      if (e.target === e.currentTarget) {
        if (onComponentClick) {
          onComponentClick('');
        }
      }
    },
    [onComponentClick],
  );

  // 使用useMemo缓存组件列表渲染
  const renderedComponents = useMemo(() => {
    return components.map(component => {
      const componentContent = (
        <Dropdown
          key={component.id}
          menu={getContextMenu(component.id)}
          trigger={['contextMenu']}
          placement="bottomLeft">
          <div
            className={`canvas-component ${selectedComponent === component.id ? 'selected' : ''} ${
              draggedComponent === component.id ? 'dragging' : ''
            }`}
            style={{
              left: component.x,
              top: component.y,
              transform: component.rotation ? `rotate(${component.rotation}deg)` : undefined,
            }}
            draggable
            onDragStart={e => handleComponentDragStart(e, component)}
            onDragEnd={handleComponentDragEnd}
            onClick={e => {
              e.stopPropagation();
              handleComponentClick(component.id);
            }}>
            <div className="component-header">
              <Text>{component.title}</Text>
              <Button
                type="text"
                size="small"
                icon={<DeleteOutlined />}
                onClick={e => {
                  e.stopPropagation();
                  onComponentDelete?.(component.id);
                }}
              />
            </div>
            <div className="component-preview">{renderComponentPreview(component)}</div>

            {/* 旋转控制点 */}
            {selectedComponent === component.id && (
              <div className="rotate-handle" onMouseDown={e => handleRotateStart(e, component)} title="左键拖拽旋转">
                <RotateRightOutlined />
              </div>
            )}
          </div>
        </Dropdown>
      );

      return componentContent;
    });
  }, [
    components,
    selectedComponent,
    draggedComponent,
    handleComponentDragStart,
    handleComponentDragEnd,
    handleComponentClick,
    handleRotateStart,
    getContextMenu,
    renderComponentPreview,
    handleCanvasClick,
  ]);

  return (
    <div
      ref={canvasRef}
      className={`canvas-area ${isDragOver ? 'drag-over' : ''} ${showGrid ? 'show-grid' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrag={handleComponentDrag}
      onClick={handleCanvasClick}>
      {/* 组件数量显示 */}
      {components.length > 0 && (
        <div className="component-count" title="点击定位到第一个组件">
          <Text type="secondary">组件数量: {components.length}</Text>
        </div>
      )}
      {components.length === 0 ? (
        <div className="empty-canvas">
          <AppstoreOutlined style={{ fontSize: 48, color: '#d9d9d9' }} />
          <Text type="secondary">拖拽组件到此处开始设计</Text>
        </div>
      ) : (
        <div className="canvas-content" onClick={handleCanvasClick}>
          {renderedComponents}
        </div>
      )}
    </div>
  );
};

export default Canvas;
