'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { BottomNav } from '@/components/BottomNav';
import { Card } from '@/components/ui/Card';
import { Bug, Code } from 'lucide-react';

export default function PracticePage() {
  const router = useRouter();
  const { user } = useStore();

  if (!user) {
    router.replace('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="mb-8">
        <h1 className="text-xl font-bold font-[Poppins]">Practice</h1>
        <p className="text-[var(--color-text-secondary)] text-sm mt-1">
          Quizzes, code challenges, and debug support
        </p>
      </header>

      <div className="space-y-4">
        <Link href="/debug">
          <Card hover featured className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-brand-blue)]/20 flex items-center justify-center">
              <Bug size={24} className="text-[var(--color-brand-blue)]" />
            </div>
            <div>
              <h3 className="font-semibold">Debug My Code</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Paste your code and get AI-powered error explanations in your language
              </p>
            </div>
          </Card>
        </Link>

        <Link href="/practice/quiz">
          <Card hover className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-success)]/20 flex items-center justify-center">
              <Code size={24} className="text-[var(--color-success)]" />
            </div>
            <div>
              <h3 className="font-semibold">Skill Quizzes</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Multiple choice and coding exercises based on your roadmap
              </p>
            </div>
          </Card>
        </Link>
      </div>

      <BottomNav />
    </div>
  );
}
