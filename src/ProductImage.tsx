import type { ImgHTMLAttributes } from 'react';

export function ProductImage({ src = '', loading = 'eager', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const optimized = /\/images\/probiotics\/[^/]+\.png$/.test(src);
  const jpeg = src.replace(/\.png$/, '.jpg');
  return (
    <img
      {...props}
      src={optimized ? jpeg : src}
      srcSet={optimized ? jpeg.replace(/\.jpg$/, '-320.jpg') + ' 320w, ' + jpeg + ' 960w' : props.srcSet}
      sizes={optimized ? props.sizes ?? '(max-width: 720px) 80vw, 440px' : props.sizes}
      loading={loading}
      decoding="async"
      width={props.width ?? 960}
      height={props.height ?? 1200}
    />
  );
}
