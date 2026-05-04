import { motion } from 'motion/react';
import { Camera, Mail, Github, Chrome } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { auth, googleProvider, githubProvider } from '@/src/lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (provider: any) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full studio-card p-10 space-y-8 text-center"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-studio-accent flex items-center justify-center text-white shadow-lg shadow-studio-accent/20">
            <Camera className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-serif">Welcome back</h1>
            <p className="text-studio-ink/50 font-light">Enter your creative sanctuary</p>
          </div>
        </div>

        {error && (
          <div className="p-3 text-sm text-red-500 bg-red-50 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <Button
            onClick={() => handleLogin(googleProvider)}
            disabled={loading}
            variant="outline"
            className="w-full h-12 rounded-full border-black/10 hover:bg-black/5 flex items-center justify-center gap-3 font-normal"
          >
            <Chrome className="w-5 h-5" />
            Continue with Google
          </Button>

          <Button
            onClick={() => handleLogin(githubProvider)}
            disabled={loading}
            variant="outline"
            className="w-full h-12 rounded-full border-black/10 hover:bg-black/5 flex items-center justify-center gap-3 font-normal"
          >
            <Github className="w-5 h-5" />
            Continue with GitHub
          </Button>
        </div>

        <div className="pt-4 text-xs text-studio-ink/30 italic">
          By continuing, you agree to AuraSnap's <br />
          Terms of Service and Privacy Policy.
        </div>
      </motion.div>
    </div>
  );
}
