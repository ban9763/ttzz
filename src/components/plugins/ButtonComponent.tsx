import { Button } from 'antd';
import React from 'react';

interface ButtonComponentProps {
  text?: string;
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  size?: 'large' | 'middle' | 'small';
  disabled?: boolean;
  width?: number;
  height?: number;
}

const ButtonComponent: React.FC<ButtonComponentProps> = ({
  text = '按钮',
  type = 'default',
  size = 'middle',
  disabled = false,
  width = 120,
  height = 40,
}) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px',
      }}>
      <Button type={type} size={size} disabled={disabled} style={{ width: '100%' }}>
        {text}
      </Button>
    </div>
  );
};

export default ButtonComponent;
