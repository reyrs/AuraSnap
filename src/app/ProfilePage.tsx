import { motion } from 'motion/react';
import { User as UserIcon, Mail, Shield, ShieldCheck, LogOut, Camera } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { auth } from '@/src/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function ProfilePage() {
  const [user] = useAuthState(auth);

  if (!user) return null;

  return (
    <div className="pt-24 pb-12 px-6 max-w-3xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <div className="relative inline-block">
          <div className="w-32 h-32 rounded-3xl overflow-hidden studio-card border-none bg-studio-ink/5">
             <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-studio-accent border-4 border-background flex items-center justify-center text-white">
             <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="space-y-1">
           <h1 className="text-3xl font-serif">{user.displayName}</h1>
           <p className="text-studio-ink/40 font-mono text-xs uppercase tracking-widest">AuraSnap Certified Creator</p>
        </div>
      </div>

      <div className="space-y-6">
         <div className="studio-card p-8 space-y-6">
            <h2 className="text-xl border-b border-black/5 pb-4">Personal Details</h2>
            <div className="grid gap-6">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-studio-bg flex items-center justify-center text-studio-ink/40">
                        <UserIcon className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="text-xs font-mono uppercase text-studio-ink/30 mb-1">Full Name</p>
                        <p className="font-medium">{user.displayName}</p>
                     </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-studio-accent text-xs">Edit</Button>
               </div>

               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-studio-bg flex items-center justify-center text-studio-ink/40">
                        <Mail className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="text-xs font-mono uppercase text-studio-ink/30 mb-1">Email Address</p>
                        <p className="font-medium">{user.email}</p>
                     </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-studio-accent text-xs">Verify</Button>
               </div>
            </div>
         </div>

         <div className="studio-card p-8 space-y-6 bg-red-50/50 border-red-100">
            <h2 className="text-xl text-red-900">Danger Zone</h2>
            <p className="text-sm text-red-600/60 font-light">Permanently sign out or delete your studio account. This action cannot be undone.</p>
            <div className="flex gap-4">
               <Button 
                onClick={() => auth.signOut()}
                variant="outline" 
                className="border-red-200 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8"
               >
                 Sign Out
               </Button>
               <Button variant="ghost" className="text-red-400 text-xs">Delete Account</Button>
            </div>
         </div>
      </div>
    </div>
  );
}
