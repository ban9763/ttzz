import { message } from 'antd';
import React, { useEffect, useState } from 'react';
import { Canvas, ComponentLibrary, DragPlatformLayout, PropertyPanel, Toolbar } from '../components';
import { BasicComponentsPlugin } from '../plugins/BasicComponentsPlugin';
import { CanvasComponent } from '../types/component';
import { componentRegistry } from '../utils/ComponentRegistry';
import { pluginManager } from '../utils/PluginManager';

const TTZZ = () => {
  const [selectedComponent, setSelectedComponent] = useState<CanvasComponent | null>(null);
  const [canvasComponents, setCanvasComponents] = useState<CanvasComponent[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(false); // 栅格显示状态

  // 初始化注册插件
  useEffect(() => {
    pluginManager.registerPlugin(BasicComponentsPlugin);
  }, []);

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
    // 处理测试组件
    if (componentData.key.startsWith('test-')) {
      const newComponent: CanvasComponent = {
        id: `${componentData.key}_${Date.now()}`,
        key: componentData.key,
        title: componentData.title,
        x: x,
        y: y,
        props: {},
        width: 120,
        height: 60,
      };

      setCanvasComponents([...canvasComponents, newComponent]);
      message.success(`已添加 ${componentData.title} 组件`);
      return;
    }

    // 从组件注册器中获取组件配置
    const componentConfig = componentRegistry.getComponent(componentData.key);

    if (!componentConfig) {
      message.error('组件配置未找到');
      return;
    }

    const newComponent: CanvasComponent = {
      id: `${componentData.key}_${Date.now()}`,
      key: componentData.key,
      title: componentData.title,
      x: x,
      y: y,
      props: componentConfig.defaultProps || {},
      width: componentConfig.defaultProps?.width || 120,
      height: componentConfig.defaultProps?.height || 60,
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
      const component = canvasComponents.find(c => c.id === componentId);
      setSelectedComponent(component || null);
    }
  };

  // 处理组件删除
  const handleComponentDelete = (componentId: string) => {
    setCanvasComponents(canvasComponents.filter(c => c.id !== componentId));
    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null);
    }
  };

  // 处理组件移动
  const handleComponentMove = (componentId: string, x: number, y: number) => {
    setCanvasComponents(canvasComponents.map(c => (c.id === componentId ? { ...c, x, y } : c)));
  };

  // 处理组件旋转
  const handleComponentRotate = (componentId: string, rotation: number) => {
    setCanvasComponents(canvasComponents.map(c => (c.id === componentId ? { ...c, rotation } : c)));
  };

  // 处理属性变更
  const handlePropertyChange = (componentId: string, props: Record<string, any>) => {
    setCanvasComponents(
      canvasComponents.map(c => (c.id === componentId ? { ...c, props: { ...c.props, ...props } } : c)),
    );

    // 更新选中的组件
    if (selectedComponent?.id === componentId) {
      setSelectedComponent({ ...selectedComponent, props: { ...selectedComponent.props, ...props } });
    }
  };

  // 处理撤销
  const handleUndo = () => {
    message.info('撤销功能待实现');
  };

  // 处理重做
  const handleRedo = () => {
    message.info('重做功能待实现');
  };

  // 处理复制
  const handleCopy = () => {
    if (selectedComponent) {
      const newComponent: CanvasComponent = {
        ...selectedComponent,
        id: `${selectedComponent.key}_${Date.now()}`,
        x: selectedComponent.x + 20,
        y: selectedComponent.y + 20,
      };
      setCanvasComponents([...canvasComponents, newComponent]);
      message.success('已复制组件');
    }
  };

  // 处理旋转
  const handleRotate = () => {
    if (selectedComponent) {
      const newRotation = (selectedComponent.rotation || 0) + 90;
      handleComponentRotate(selectedComponent.id, newRotation);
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
          selectedComponent={selectedComponent?.id || null}
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
          onComponentClick={handleComponentClick}
          onComponentDelete={handleComponentDelete}
          onComponentMove={handleComponentMove}
          onComponentRotate={handleComponentRotate}
          onPropertyChange={handlePropertyChange}
          collapsed={collapsed}
          showGrid={showGrid}
        />
      }
      propertySiderContent={
        <PropertyPanel selectedComponent={selectedComponent} onPropertyChange={handlePropertyChange} />
      }
      footerContent={
        <Toolbar
          selectedComponent={selectedComponent?.id || null}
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
