import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Wand2, Sparkles, Image as ImageIcon, Download, Check, ArrowLeft, Loader2, Eraser } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '@/src/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function EditorPage() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [activeFilter, setActiveFilter] = useState('none');
  const [beautyLevel, setBeautyLevel] = useState(50);
  const [bgType, setBgType] = useState('none');

  useEffect(() => {
    const saved = localStorage.getItem('temp_capture');
    if (!saved) {
      navigate('/camera');
      return;
    }
    setOriginalImage(saved);
  }, [navigate]);

  const applyFilters = async () => {
    if (!canvasRef.current || !originalImage) return;
    setProcessing(true);
    
    // Simulate complex AI processing
    await new Promise(r => setTimeout(r, 1200));
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = originalImage;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw original
      ctx.drawImage(img, 0, 0);

      // Apply Filter Logic (Canvas API)
      if (activeFilter === 'cinematic') {
        ctx.fillStyle = 'rgba(20, 0, 40, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = 'rgba(255, 200, 150, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (activeFilter === 'vintage') {
        ctx.fillStyle = 'rgba(200, 150, 100, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.filter = 'sepia(0.5) contrast(1.2)';
      } else if (activeFilter === 'soft-glow') {
        ctx.filter = 'brightness(1.1) contrast(0.9) blur(0.5px)';
      }

      ctx.globalCompositeOperation = 'source-over';
      setProcessing(false);
    };
  };

  const handleSave = async () => {
    if (!auth.currentUser || !canvasRef.current) return;
    setProcessing(true);
    
    try {
      const processedUrl = canvasRef.current.toDataURL('image/jpeg', 0.9);
      await addDoc(collection(db, 'photos'), {
        userId: auth.currentUser.uid,
        originalUrl: originalImage,
        processedUrl: processedUrl,
        status: 'processed',
        createdAt: serverTimestamp(),
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
      {/* Preview Section */}
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate('/camera')} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Camera
          </Button>
          <div className="flex items-center gap-4 text-xs font-mono text-studio-ink/40">
             <span>RES: 1080P</span>
             <span>AI: ACTIVE</span>
          </div>
        </div>

        <div className="relative aspect-[4/3] bg-studio-ink/5 rounded-[2rem] overflow-hidden studio-card border-4 border-background shadow-xl">
           <canvas ref={canvasRef} className="w-full h-full object-cover" />
           {processing && (
             <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-10">
                <div className="text-center space-y-3">
                    <Loader2 className="w-10 h-10 animate-spin text-studio-accent mx-auto" />
                    <p className="font-serif italic">Enhancing your aura...</p>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Controls Section */}
      <div className="w-full lg:w-96 space-y-8">
        <div className="space-y-6">
           <h2 className="text-2xl font-serif border-b border-black/5 pb-4">Aura Editor</h2>
           
           {/* Beauty Module */}
           <div className="space-y-4">
              <div className="flex items-center justify-between">
                 <span className="flex items-center gap-2 text-sm font-medium">
                    <Sparkles className="w-4 h-4 text-studio-accent" />
                    Skin Smoothing
                 </span>
                 <span className="text-xs font-mono text-studio-ink/40">{beautyLevel}%</span>
              </div>
              <input 
                type="range" 
                value={beautyLevel} 
                onChange={(e) => setBeautyLevel(parseInt(e.target.value))}
                className="w-full accent-studio-accent"
              />
           </div>

           {/* Filter Module */}
           <div className="space-y-4">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Wand2 className="w-4 h-4 text-studio-accent" />
                Artistic Filters
              </span>
              <div className="grid grid-cols-3 gap-2">
                 {['none', 'soft-glow', 'cinematic', 'vintage', 'neon', 'anime'].map((f) => (
                   <button
                    key={f}
                    onClick={() => { setActiveFilter(f); applyFilters(); }}
                    className={`px-3 py-2 text-[10px] uppercase tracking-widest rounded-lg border transition-all ${
                      activeFilter === f ? 'bg-studio-ink text-background border-studio-ink shadow-lg shadow-studio-ink/20' : 'bg-background border-border hover:border-foreground/20'
                    }`}
                   >
                     {f}
                   </button>
                 ))}
              </div>
           </div>

           {/* Background Module */}
           <div className="space-y-4">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Eraser className="w-4 h-4 text-studio-accent" />
                Environment
              </span>
              <div className="grid grid-cols-3 gap-2">
                 {['Original', 'Studio White', 'Office', 'Gradient', 'Blur'].map((b) => (
                   <button
                    key={b}
                    onClick={() => setBgType(b)}
                    className={`px-3 py-2 text-[10px] uppercase tracking-widest rounded-lg border transition-all ${
                      bgType === b ? 'bg-studio-accent text-white border-studio-accent' : 'bg-white border-black/5'
                    }`}
                   >
                     {b}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="space-y-3 pt-6">
           <Button 
            onClick={handleSave} 
            disabled={processing}
            className="w-full bg-foreground text-background rounded-full py-6 text-lg hover:bg-foreground/90 flex items-center gap-2"
           >
             <Check className="w-5 h-5" /> Save to Gallery
           </Button>
           <Button variant="outline" className="w-full rounded-full py-6 border-black/10">
              <Download className="w-4 h-4 mr-2" /> Quick Export PNG
           </Button>
        </div>
      </div>
    </div>
  );
}
