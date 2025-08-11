import { Typography } from 'antd';
import React from 'react';

const { Text } = Typography;

interface TextComponentProps {
  content?: string;
  fontSize?: number;
  color?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  width?: number;
  height?: number;
}

const TextComponent: React.FC<TextComponentProps> = ({
  content = '文本内容',
  fontSize = 14,
  color = '#000000',
  fontWeight = 'normal',
  textAlign = 'left',
  width = 120,
  height = 60,
}) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
        padding: '8px',
      }}>
      <Text
        style={{
          fontSize: fontSize,
          color: color,
          fontWeight: fontWeight,
          textAlign: textAlign,
          margin: 0,
          lineHeight: 1.2,
        }}>
        {content}
      </Text>
    </div>
  );
};

export default TextComponent;
