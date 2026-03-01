'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { BottomNav } from '@/components/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, Mic, Map, Settings, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useStore();

  if (!user) {
    router.replace('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    if (typeof window !== 'undefined') localStorage.removeItem('nexura_token');
    router.replace('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="mb-8">
        <h1 className="text-xl font-bold font-[Poppins]">Profile</h1>
      </header>

      <Card className="p-6 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[var(--color-brand-blue)] flex items-center justify-center text-2xl font-bold text-white">
          {user.full_name?.charAt(0) || 'U'}
        </div>
        <div>
          <h2 className="font-semibold text-lg">{user.full_name}</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">{user.email}</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            {(user.career_goals || []).map((g) => (
              <span key={g} className="text-xs px-2 py-1 rounded-full bg-[var(--color-surface-2)]">
                {g}
              </span>
            ))}
          </div>
        </div>
      </Card>

      <Card className="mb-4">
        <div className="flex items-center justify-between py-3">
          <span className="text-[var(--color-text-secondary)]">Days Active</span>
          <span className="font-semibold">{user.streak_count || 0}</span>
        </div>
        <div className="flex items-center justify-between py-3 border-t border-[var(--color-border)]">
          <span className="text-[var(--color-text-secondary)]">XP Earned</span>
          <span className="font-semibold text-[var(--color-brand-gold)]">{user.xp_total || 0}</span>
        </div>
      </Card>

      <div className="space-y-2 mb-8">
        <Link href="/upload">
          <Card hover className="flex items-center gap-4 p-4">
            <FileText size={24} className="text-[var(--color-brand-blue)]" />
            <span>My Documents</span>
          </Card>
        </Link>
        <Link href="/interview">
          <Card hover className="flex items-center gap-4 p-4">
            <Mic size={24} className="text-[var(--color-brand-blue)]" />
            <span>Interview History</span>
          </Card>
        </Link>
        <Link href="/roadmap">
          <Card hover className="flex items-center gap-4 p-4">
            <Map size={24} className="text-[var(--color-brand-blue)]" />
            <span>Roadmap History</span>
          </Card>
        </Link>
        <Link href="/onboarding">
          <Card hover className="flex items-center gap-4 p-4">
            <Settings size={24} className="text-[var(--color-brand-blue)]" />
            <span>Settings</span>
          </Card>
        </Link>
      </div>

      <Button variant="outline" onClick={handleLogout} className="w-full">
        <LogOut size={20} className="mr-2" />
        Log Out
      </Button>
    </div>
  );
}
