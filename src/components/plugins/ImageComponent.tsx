import { Image } from 'antd';
import React from 'react';

interface ImageComponentProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
}

const ImageComponent: React.FC<ImageComponentProps> = ({
  src = 'https://via.placeholder.com/120x80?text=图片',
  alt = '图片',
  width = 120,
  height = 80,
  fit = 'cover',
}) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        padding: '8px',
      }}>
      <Image
        src={src}
        alt={alt}
        width="100%"
        height="100%"
        style={{
          objectFit: fit,
          borderRadius: '4px',
        }}
        preview={false}
      />
    </div>
  );
};

export default ImageComponent;
