import React from 'react';
import Logo from '@/components/logo';
import { Progress } from '@/components/ui/progress';

interface PreloaderProps {
  progress: number;
}

const Preloader: React.FC<PreloaderProps> = ({ progress }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-500">
      <div className="w-full max-w-xs flex flex-col items-center gap-6">
        <Logo />
        <div className="w-full">
            <Progress value={progress} className="h-2 bg-zinc-800" />
            <p className="text-center text-sm text-muted-foreground mt-2">{progress}% Loaded</p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
