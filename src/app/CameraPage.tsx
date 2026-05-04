import { useState } from 'react';
import { CameraEngine } from '@/src/components/camera/CameraEngine';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function CameraPage() {
  const navigate = useNavigate();

  const handleCapture = (image: string) => {
    localStorage.setItem('temp_capture', image);
    navigate('/editor');
  };

  return (
    <div className="pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif"
          >
            Find your angle
          </motion.h1>
          <p className="text-studio-ink/40 font-light tracking-widest uppercase text-xs">AuraSnap Private Studio</p>
        </div>

        <CameraEngine onCapture={handleCapture} />
        
        <div className="flex justify-center gap-12 text-studio-ink/20 font-serif italic text-lg px-6 text-center">
            <span className="hidden md:inline">soft glow ready</span>
            <span className="hidden md:inline">face landmarks active</span>
            <span className="hidden md:inline">studio lighting optimized</span>
        </div>
      </div>
    </div>
  );
}
