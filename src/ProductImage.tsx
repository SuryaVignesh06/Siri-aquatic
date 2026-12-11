import { useState, type ImgHTMLAttributes } from 'react';

/** Small baseline JPEGs for broad decoding support; originals remain a real fallback. */
export function ProductImage({ src = '', loading = 'eager', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
 const [failedSrc, setFailedSrc] = useState('');
 const optimized = /\/images\/probiotics\/[^/]+\.png$/.test(src);
 const useOriginal = failedSrc === src;
 const jpeg = src.replace(/\.png$/, '.jpg');
 return <img {...props}
   src={optimized && !useOriginal ? jpeg : src}
   srcSet={optimized && !useOriginal ? `${jpeg.replace(/\.jpg$/, '-320.jpg')} 320w, ${jpeg} 960w` : undefined}
   sizes={optimized ? (props.sizes ?? '(max-width: 720px) 80vw, 440px') : props.sizes}
   loading={loading} decoding="async" width={props.width ?? 960} height={props.height ?? 1200}
   onError={event => {
     if (optimized && !useOriginal) setFailedSrc(src);
     else props.onError?.(event);
   }} />;
}

