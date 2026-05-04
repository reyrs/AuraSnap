import { Link } from 'react-router-dom';
import { Camera, User, LogOut, LayoutDashboard, Sun, Moon } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { auth } from '@/src/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useTheme } from '@/src/lib/ThemeContext';

export function Navbar() {
  const [user] = useAuthState(auth);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-surface rounded-full px-6 py-3 shadow-sm">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-studio-accent flex items-center justify-center">
            <Camera className="text-white w-5 h-5" />
          </div>
          <span className="font-serif text-xl tracking-tight font-medium text-foreground">AuraSnap</span>
        </Link>

        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="rounded-full text-foreground/60 hover:text-foreground"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>

          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/camera">
                <Button variant="default" size="sm" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-5">
                  Capture
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="ghost" size="icon" className="text-foreground/60 hover:text-foreground">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/login">
              <Button variant="default" size="sm" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6">
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
