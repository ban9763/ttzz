import { message } from 'antd';
import React, { useState } from 'react';
import { Canvas, ComponentLibrary, DragPlatformLayout, PropertyPanel, Toolbar } from '../components';

interface CanvasComponent {
  id: string;
  key: string;
  title: string;
  x: number;
  y: number;
  rotation?: number; // 旋转角度（度）
}

const TTZZ = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [canvasComponents, setCanvasComponents] = useState<CanvasComponent[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(false); // 栅格显示状态

  // 处理栅格开关
  const handleToggleGrid = () => {
    setShowGrid(!showGrid);
    message.success(showGrid ? '已关闭栅格对齐' : '已开启栅格对齐');
  };

  // 处理组件拖拽
  const handleDragStart = (e: React.DragEvent, component: any) => {
    e.dataTransfer.setData('component', JSON.stringify(component));
  };

  // 处理画布拖拽
  const handleCanvasDrop = (componentData: any, x: number, y: number) => {
    const newComponent = {
      ...componentData,
      id: `${componentData.key}_${Date.now()}`,
      x: x,
      y: y,
    };
    setCanvasComponents([...canvasComponents, newComponent]);
    message.success(`已添加 ${componentData.title} 组件`);
  };

  const handleCanvasDragOver = (_: React.DragEvent) => {
    // Canvas组件已经处理了preventDefault
  };

  // 处理组件选择
  const handleComponentClick = (componentId: string) => {
    // 如果传入空字符串，则取消选中
    if (componentId === '') {
      setSelectedComponent(null);
    } else {
      setSelectedComponent(componentId);
    }
  };

  // 处理组件删除
  const handleComponentDelete = (componentId: string) => {
    setCanvasComponents(canvasComponents.filter(c => c.id !== componentId));
    if (selectedComponent === componentId) {
      setSelectedComponent(null);
    }
  };

  // 处理组件移动
  const handleComponentMove = (componentId: string, x: number, y: number) => {
    setCanvasComponents(prevComponents => {
      // 直接修改数组，避免创建新对象
      const newComponents = [...prevComponents];
      const index = newComponents.findIndex(c => c.id === componentId);
      if (index !== -1) {
        // 直接修改属性，避免创建新对象
        newComponents[index].x = x;
        newComponents[index].y = y;
      }
      return newComponents;
    });
  };

  // 处理组件旋转
  const handleComponentRotate = (componentId: string, rotation: number) => {
    setCanvasComponents(prevComponents => {
      // 直接修改数组，避免创建新对象
      const newComponents = [...prevComponents];
      const index = newComponents.findIndex(c => c.id === componentId);
      if (index !== -1) {
        // 直接修改属性，避免创建新对象
        newComponents[index].rotation = rotation;
      }
      return newComponents;
    });
  };

  // 工具栏事件处理
  const handleUndo = () => {
    message.info('撤销功能待实现');
  };

  const handleRedo = () => {
    message.info('重做功能待实现');
  };

  const handleCopy = () => {
    message.info('复制功能待实现');
  };

  const handleRotate = () => {
    if (selectedComponent) {
      // 旋转选中的组件90度
      const component = canvasComponents.find(c => c.id === selectedComponent);
      if (component) {
        const currentRotation = component.rotation || 0;
        const newRotation = (currentRotation + 90) % 360;
        handleComponentRotate(selectedComponent, newRotation);
        message.success('组件已旋转90°');
      }
    }
  };

  const handleDelete = () => {
    if (selectedComponent) {
      handleComponentDelete(selectedComponent);
      message.success('已删除选中组件');
    }
  };

  const handleDeleteAll = () => {
    if (canvasComponents.length > 0) {
      setCanvasComponents([]);
      setSelectedComponent(null);
      message.success('已删除全部组件');
    } else {
      message.info('画布中暂无组件');
    }
  };

  const handlePreview = () => {
    message.info('预览功能待实现');
  };

  const handleSave = () => {
    message.success('保存成功');
  };

  const handlePublish = () => {
    message.success('发布成功');
  };

  return (
    <DragPlatformLayout
      componentSiderContent={<ComponentLibrary onDragStart={handleDragStart} collapsed={collapsed} />}
      canvasContent={
        <Canvas
          components={canvasComponents}
          selectedComponent={selectedComponent}
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
          onComponentClick={handleComponentClick}
          onComponentDelete={handleComponentDelete}
          onComponentMove={handleComponentMove}
          onComponentRotate={handleComponentRotate}
          collapsed={collapsed}
          showGrid={showGrid}
        />
      }
      propertySiderContent={<PropertyPanel selectedComponent={selectedComponent} />}
      footerContent={
        <Toolbar
          selectedComponent={selectedComponent}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onCopy={handleCopy}
          onDeleteAll={handleDeleteAll}
          onRotate={handleRotate}
          onPreview={handlePreview}
          onSave={handleSave}
          onPublish={handlePublish}
          showGrid={showGrid}
          onToggleGrid={handleToggleGrid}
        />
      }
      collapsed={collapsed}
      onCollapse={setCollapsed}
    />
  );
};

export default TTZZ;
