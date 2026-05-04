import { motion } from 'motion/react';
import { Camera, Image as ImageIcon, Sparkles, Clock, ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Link } from 'react-router-dom';
import { auth, db } from '@/src/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';
import { useCollectionData } from 'react-firebase-hooks/firestore';

export default function Dashboard() {
  const [user] = useAuthState(auth);
  
  // Fetch recent photos
  const photosRef = collection(db, 'photos');
  const q = user ? query(
    photosRef, 
    where('userId', '==', user.uid), 
    orderBy('createdAt', 'desc'),
    limit(4)
  ) : null;
  
  const [recentPhotos] = useCollectionData(q);

  const stats = [
    { label: "Total Captures", value: recentPhotos?.length || 0, icon: <ImageIcon className="w-4 h-4" /> },
    { label: "AI Enhancements", value: 0, icon: <Sparkles className="w-4 h-4" /> },
    { label: "Studio Hours", value: "1.2h", icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto space-y-12">
      {/* Welcome Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif">Welcome back, {user?.displayName?.split(' ')[0]}</h1>
          <p className="text-studio-ink/50 font-light tracking-wide">The studio is ready for your next masterpiece.</p>
        </div>
        <Link to="/camera">
          <Button className="bg-foreground text-background rounded-full px-8 py-6 h-auto text-lg hover:scale-105 transition-transform flex items-center gap-2 group">
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            New Session
          </Button>
        </Link>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="studio-card p-6 flex items-center justify-between"
          >
            <div className="space-y-1">
              <p className="text-sm text-studio-ink/40 font-medium uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-serif">{stat.value}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-studio-bg flex items-center justify-center text-studio-ink/30">
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 pb-4">
          <h2 className="text-2xl">Recent Snapshots</h2>
          <Link to="/gallery" className="text-sm text-studio-accent font-medium hover:underline flex items-center gap-1">
            View All Gallery <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recentPhotos && recentPhotos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentPhotos.map((photo: any) => (
              <motion.div
                key={photo.id}
                whileHover={{ y: -5 }}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-black/5 studio-card border-none"
              >
                <img 
                  src={photo.processedUrl || photo.originalUrl} 
                  alt="Snapshot"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                  <p className="text-white text-xs">{photo.createdAt?.toDate() ? new Date(photo.createdAt.toDate()).toLocaleDateString() : 'Just now'}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4 rounded-3xl border-2 border-dashed border-black/5">
                <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center mx-auto text-black/20">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-lg">No captures yet</p>
                  <p className="text-sm text-studio-ink/40">Start your first session to see your photos here.</p>
                </div>
          </div>
        )}
      </section>
    </div>
  );
}
