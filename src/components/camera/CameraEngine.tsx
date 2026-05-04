import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCw, Sparkles, Check, X } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface CameraEngineProps {
  onCapture: (imageSrc: string) => void;
}

export function CameraEngine({ onCapture }: CameraEngineProps) {
  const webcamRef = useRef<Webcam>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setCapturedImage(imageSrc);
    }
  }, [webcamRef]);

  const startCountdown = () => {
    setIsCounting(true);
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsCounting(false);
          capture();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] rounded-[2.5rem] overflow-hidden studio-card border-8 border-background shadow-2xl bg-studio-ink/5">
      {!capturedImage ? (
        <>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="w-full h-full object-cover"
            videoConstraints={{ facingMode: "user" }}
            mirrored={false}
            imageSmoothing={true}
            forceScreenshotSourceSize={false}
            disablePictureInPicture={true}
            onUserMedia={() => {}}
            onUserMediaError={() => {}}
            minScreenshotHeight={0}
            minScreenshotWidth={0}
          />
          
          <AnimatePresence>
            {isCounting && (
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm z-10"
              >
                <span className="text-9xl font-serif text-white drop-shadow-2xl">{countdown}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-10 left-0 right-0 flex justify-center items-center gap-6 z-20">
            <Button 
                variant="outline" 
                size="icon" 
                className="w-14 h-14 rounded-full glass-surface border-white/50 text-white hover:bg-white/20"
                onClick={() => {}} 
            >
              <RefreshCw className="w-6 h-6" />
            </Button>

            <button 
                onClick={startCountdown}
                disabled={isCounting}
                className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-inner group disabled:opacity-50 transition-all active:scale-95"
            >
                <div className="w-20 h-20 rounded-full border-4 border-studio-ink group-hover:scale-90 transition-transform flex items-center justify-center">
                    <Camera className="w-8 h-8 text-studio-ink" />
                </div>
            </button>

            <Button 
                variant="outline" 
                size="icon" 
                className="w-14 h-14 rounded-full glass-surface border-white/50 text-white hover:bg-white/20"
                onClick={() => {}} 
            >
              <Sparkles className="w-6 h-6" />
            </Button>
          </div>
        </>
      ) : (
        <div className="relative w-full h-full">
           <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/20" />
           
           <div className="absolute bottom-10 left-0 right-0 flex justify-center items-center gap-8 z-20">
              <Button 
                onClick={() => setCapturedImage(null)}
                className="bg-red-500/20 backdrop-blur-xl border border-red-500/30 text-white w-20 h-20 rounded-full hover:bg-red-500/30 group p-0"
              >
                <X className="w-8 h-8 group-hover:rotate-90 transition-transform" />
              </Button>
              
              <Button 
                onClick={() => onCapture(capturedImage)}
                className="bg-studio-accent text-white w-28 h-28 rounded-full shadow-lg shadow-studio-accent/40 hover:scale-105 transition-transform"
              >
                <Check className="w-12 h-12" />
              </Button>
           </div>
        </div>
      )}
    </div>
  );
}
