'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { BottomNav } from '@/components/BottomNav';
import { ScoreGauge } from '@/components/ScoreGauge';
import { Card } from '@/components/ui/Card';
import { FileText, Map, Code, Mic } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, analysis, roadmap, employabilityScore } = useStore();

  useEffect(() => {
    if (!user) router.replace('/');
  }, [user, router]);

  const isEmpty = !analysis && !roadmap;
  const score = analysis?.readiness_score ?? employabilityScore;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] pb-20">
      <header className="p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-[Poppins]">NEXURA</h1>
      </header>

      <main className="px-6 space-y-6">
        <div>
          <h2 className="text-lg font-medium">
            Hi {user.full_name?.split(' ')[0] || 'there'}!
            {user.streak_count > 0 && (
              <span className="text-[var(--color-brand-gold)] ml-2">🔥 Day {user.streak_count}</span>
            )}
          </h2>
        </div>

        {isEmpty ? (
          <Card featured className="p-8 text-center">
            <p className="text-lg font-medium mb-2">Let&apos;s build your career roadmap!</p>
            <p className="text-[var(--color-text-secondary)] mb-6">0% complete — 3 steps to your first Employability Score</p>
            <Link href="/upload">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient text-white rounded-xl py-4 px-6 font-semibold inline-block"
              >
                Start by uploading your Resume & Job Description
              </motion.div>
            </Link>
          </Card>
        ) : (
          <>
            <Card featured className="flex items-center justify-between gap-6 p-6">
              <ScoreGauge value={score} size={120} label="Readiness" />
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Career Readiness Score</p>
                <p className="text-2xl font-bold">{score < 40 ? 'Developing' : score < 70 ? 'Employable' : 'Ready'}</p>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Link href="/upload">
                <Card hover className="flex flex-col items-center gap-2 py-4">
                  <FileText size={32} className="text-[var(--color-brand-blue)]" />
                  <span className="text-sm font-medium">Resume</span>
                </Card>
              </Link>
              <Link href="/roadmap">
                <Card hover className="flex flex-col items-center gap-2 py-4">
                  <Map size={32} className="text-[var(--color-brand-blue)]" />
                  <span className="text-sm font-medium">Roadmap</span>
                </Card>
              </Link>
              <Link href="/practice">
                <Card hover className="flex flex-col items-center gap-2 py-4">
                  <Code size={32} className="text-[var(--color-brand-blue)]" />
                  <span className="text-sm font-medium">Practice</span>
                </Card>
              </Link>
              <Link href="/interview">
                <Card hover className="flex flex-col items-center gap-2 py-4">
                  <Mic size={32} className="text-[var(--color-brand-blue)]" />
                  <span className="text-sm font-medium">Interview</span>
                </Card>
              </Link>
            </div>

            {analysis && analysis.technical_gaps?.length > 0 && (
              <Card>
                <h3 className="font-semibold mb-3">Skill Gaps</h3>
                <ul className="space-y-2">
                  {analysis.technical_gaps.slice(0, 4).map((g, i) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span>{g.skill_name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        g.severity === 'high' ? 'bg-[var(--color-error)]/20 text-[var(--color-error)]' :
                        g.severity === 'medium' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
                        'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                      }`}>
                        {g.severity}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/analysis" className="block mt-4 text-sm text-[var(--color-brand-blue)]">
                  View full analysis →
                </Link>
              </Card>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
