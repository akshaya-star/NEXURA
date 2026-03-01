'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';

export default function WelcomePage() {
  const router = useRouter();
  const { user } = useStore();

  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  return (
    <div className="nexura-gradient min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle star particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl font-bold font-[Poppins] text-white mb-2">NEXURA</h1>
        <p className="text-xl text-[var(--color-brand-gold)] font-medium mb-12">
          From Learning to Earning
        </p>
        <p className="text-2xl font-semibold text-white mb-4">Your AI-Powered Career Coach</p>
        <p className="text-[var(--color-text-secondary)] mb-12">
          Resume → Skill Gap → Roadmap → Interview → Job
        </p>

        <div className="flex flex-col gap-4 max-w-sm mx-auto">
          <Button
            className="w-full py-4 text-lg"
            onClick={() => router.push('/register')}
          >
            Get Started — It&apos;s Free
          </Button>
          <button
            onClick={() => router.push('/login')}
            className="text-[var(--color-brand-blue)] hover:underline"
          >
            Already have an account? Log In
          </button>
        </div>
      </motion.div>

      <p className="absolute bottom-4 right-4 text-xs text-[var(--color-text-disabled)]">v1.0.0</p>
    </div>
  );
}
