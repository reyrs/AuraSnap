import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Download, ExternalLink, Filter, Grid2X2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { auth, db } from '@/src/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, query, where, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { useCollectionData } from 'react-firebase-hooks/firestore';
import { useNavigate, Link } from 'react-router-dom';

export default function GalleryPage() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  const photosRef = collection(db, 'photos');
  const q = user ? query(
    photosRef, 
    where('userId', '==', user.uid), 
    orderBy('createdAt', 'desc')
  ) : null;
  
  const [photos, loading] = useCollectionData(q);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Delete this masterpiece?')) return;
    try {
      await deleteDoc(doc(db, 'photos', id));
      if (selectedPhoto?.id === id) setSelectedPhoto(null);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/5">
        <div className="space-y-2">
          <Link to="/dashboard" className="text-xs font-mono text-studio-accent uppercase tracking-widest hover:underline flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-serif">Studio Archives</h1>
          <p className="text-studio-ink/40 font-light italic">Your collection of aura-captured moments.</p>
        </div>
        
        <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" className="rounded-full border-black/5">
              <Filter className="w-4 h-4 mr-2" /> Filter
           </Button>
           <Button variant="outline" size="sm" className="rounded-full border-black/5 flex md:flex">
              <Grid2X2 className="w-4 h-4 mr-2" /> Grid
           </Button>
        </div>
      </header>

      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center gap-4">
           <Loader2 className="w-8 h-8 animate-spin text-studio-accent" />
           <p className="font-serif italic animate-pulse">Retrieving your archives...</p>
        </div>
      ) : photos && photos.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {photos.map((photo: any) => (
            <motion.div
              layoutId={photo.id}
              key={photo.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSelectedPhoto(photo)}
              className="relative break-inside-avoid rounded-2xl overflow-hidden studio-card border-none group cursor-pointer"
            >
              <img 
                src={photo.processedUrl || photo.originalUrl} 
                alt="Studio Shot" 
                className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                   <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={(e) => handleDelete(photo.id, e)}
                    className="text-white hover:bg-white/20"
                   >
                     <Trash2 className="w-5 h-5" />
                   </Button>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-[10px] text-white/60 font-mono tracking-widest uppercase">
                      {photo.createdAt?.toDate() ? new Date(photo.createdAt.toDate()).toLocaleDateString() : 'Just now'}
                   </span>
                   <button 
                    onClick={(e) => { e.stopPropagation(); downloadImage(photo.processedUrl || photo.originalUrl, `aura-${photo.id}.jpg`); }}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                   >
                     <Download className="w-5 h-5 text-studio-ink" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center space-y-6">
           <div className="w-20 h-20 bg-studio-ink/5 rounded-full flex items-center justify-center mx-auto text-studio-ink/20">
              <Grid2X2 className="w-10 h-10" />
           </div>
           <p className="text-xl font-serif">The archive is empty.</p>
           <Button onClick={() => navigate('/camera')} variant="outline" className="rounded-full px-8">
              Capture your first aura
           </Button>
        </div>
      )}

      {/* Lightbox / Detail View */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-3xl flex items-center justify-center p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
               <div className="flex justify-between items-center text-white px-2">
                  <div className="space-y-1">
                    <p className="text-sm font-mono tracking-widest uppercase opacity-60">Snapshot Detail</p>
                    <p className="font-serif text-2xl">Studio #{selectedPhoto.id?.slice(-4)}</p>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedPhoto(null)} className="text-white hover:bg-white/10 uppercase tracking-widest text-[10px]">
                    Close
                  </Button>
               </div>

               <div className="flex-1 rounded-3xl overflow-hidden shadow-2xl bg-black/20 ring-1 ring-white/10">
                  <img src={selectedPhoto.processedUrl || selectedPhoto.originalUrl} className="w-full h-full object-contain" />
               </div>

               <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button 
                    onClick={() => downloadImage(selectedPhoto.processedUrl || selectedPhoto.originalUrl, `aura-${selectedPhoto.id}.jpg`)}
                    className="bg-background text-foreground rounded-full px-8 py-6 h-auto hover:bg-background/90 border border-border"
                  >
                    <Download className="w-5 h-5 mr-2" /> Download JPG
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-white/10 text-white rounded-full px-8 py-6 h-auto hover:bg-white/5"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" /> Share Moment
                  </Button>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
