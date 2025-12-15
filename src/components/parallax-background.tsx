'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';

interface ParallaxBackgroundProps {
  imageSequence: string[];
}

const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({ imageSequence }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef<number>(0);
  const [isReady, setIsReady] = useState(false);

  const preloadImages = useCallback(async () => {
    setIsReady(false);
    const promises = imageSequence.map((src) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
        img.onerror = reject;
      });
    });
    imagesRef.current = await Promise.all(promises);
    setIsReady(true);
  }, [imageSequence]);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  const drawImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isReady) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    
    const frameIndex = frameIndexRef.current;
    const img = imagesRef.current[frameIndex];
    if (!img) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    
    // Scale the image down by a factor (e.g., 0.8 for 80% of original size)
    const scaleFactor = 0.8; 
    
    const hRatio = (canvasWidth / img.width) * scaleFactor;
    const vRatio = (canvasHeight / img.height) * scaleFactor;
    const ratio = Math.max(hRatio, vRatio);
    
    const xOffset = canvasWidth * 0.1; // Nudge to the right
    const centerShift_x = (canvasWidth - img.width * ratio) / 2 + xOffset;
    const centerShift_y = (canvasHeight - img.height * ratio) / 2;
    
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    context.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  }, [isReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const resizeObserver = new ResizeObserver(() => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        drawImage();
    });

    resizeObserver.observe(canvas);
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    if(isReady) {
        drawImage();
    }

    return () => resizeObserver.disconnect();
  }, [drawImage, isReady]);

  useEffect(() => {
    if (!isReady) return;

    const handleScroll = () => {
      const scrollFraction = window.scrollY / (document.documentElement.clientHeight);
      const newFrameIndex = Math.min(
        imagesRef.current.length - 1,
        Math.max(0, Math.floor(scrollFraction * imagesRef.current.length))
      );

      if (newFrameIndex !== frameIndexRef.current) {
        frameIndexRef.current = newFrameIndex;
        requestAnimationFrame(drawImage);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial draw
    requestAnimationFrame(drawImage);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isReady, drawImage]);


  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
};

export default ParallaxBackground;
