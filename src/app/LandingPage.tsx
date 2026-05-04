import { motion } from 'motion/react';
import { Camera, Sparkles, Wand2, Download, Zap, Heart } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI Beauty Engine",
      description: "Intelligent skin smoothing and facial balancing for that perfect glow."
    },
    {
      icon: <Wand2 className="w-6 h-6" />,
      title: "Studio Effects",
      description: "Cinematic, Vintage, and Anime filters that transform your capture into art."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Background Magic",
      description: "Instantly switch environments. From minimalist studios to office vibes."
    }
  ];

  return (
    <div className="pt-24 pb-12 overflow-hidden">
      {/* Hero Section */}
      <section className="px-6 relative">
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-studio-accent/10 text-studio-accent text-sm font-medium mb-6">
              The Future of Digital Portraits
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] text-studio-ink">
              Capture your <br />
              <span className="italic font-serif">true essence</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-studio-ink/60 max-w-2xl mx-auto font-light"
          >
            AuraSnap blends elite AI vision with studio-grade effects.
            Experience the world's most sophisticated digital photobooth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/camera">
              <Button size="lg" className="bg-foreground text-background rounded-full px-8 py-7 text-lg hover:scale-105 transition-transform">
                Enter Studio
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="border-studio-ink/10 rounded-full px-8 py-7 text-lg hover:bg-background/40">
                View Gallery
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl -z-10 aspect-square">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-studio-accent/5 rounded-full blur-[100px] animate-pulse" />
           <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-studio-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </section>

      {/* Feature Grid */}
      <section className="mt-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="studio-card p-8 group hover:border-studio-accent/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-studio-bg border border-border flex items-center justify-center text-studio-accent mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl mb-3">{feature.title}</h3>
              <p className="text-studio-ink/50 font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 pt-12 border-t border-black/5 text-center px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-studio-ink/40 text-sm pb-12">
          <p>© 2026 AuraSnap. Crafted for the minimalist.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-studio-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-studio-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-studio-accent transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
