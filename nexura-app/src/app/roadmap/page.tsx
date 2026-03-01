'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { BottomNav } from '@/components/BottomNav';
import { Card } from '@/components/ui/Card';
import { CheckCircle, Circle, Play, Video, BookOpen, Code } from 'lucide-react';

export default function RoadmapPage() {
  const router = useRouter();
  const { user, roadmap, analysis } = useStore();

  if (!user) {
    router.replace('/');
    return null;
  }

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
        <header className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
          <h1 className="text-xl font-bold font-[Poppins]">My Roadmap</h1>
        </header>
        <Card className="p-8 text-center">
          <p className="text-[var(--color-text-secondary)] mb-6">You haven&apos;t generated a roadmap yet.</p>
          <Link href={analysis ? '/roadmap/config' : '/upload'}>
            <span className="btn-gradient text-white rounded-xl py-4 px-6 font-semibold inline-block">
              {analysis ? 'Build My Roadmap' : 'Upload Resume & JD First'}
            </span>
          </Link>
        </Card>
        <BottomNav />
      </div>
    );
  }

  const tasks = roadmap.tasks || [];
  const completed = tasks.filter((t) => t.is_completed).length;
  const progress = roadmap.total_tasks ? (completed / roadmap.total_tasks) * 100 : 0;

  const byWeek = tasks.reduce((acc: Record<number, typeof tasks>, t) => {
    const w = t.week_number || 1;
    if (!acc[w]) acc[w] = [];
    acc[w].push(t);
    return acc;
  }, {});

  const iconMap = { video: Video, reading: BookOpen, 'hands-on': Code, quiz: Code };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex items-center gap-4 mb-6">
        <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
        <h1 className="text-xl font-bold font-[Poppins]">My Roadmap</h1>
      </header>

      <Card className="mb-6 p-4">
        <h3 className="font-semibold">{roadmap.duration_days}-Day {roadmap.career_goal}</h3>
        <div className="mt-2 h-2 rounded-full bg-[var(--color-surface-3)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-success)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-[var(--color-text-secondary)] mt-2">
          {completed} of {roadmap.total_tasks} tasks · {Math.round(progress)}% complete
        </p>
      </Card>

      <div className="space-y-6">
        {Object.entries(byWeek).map(([week, weekTasks]) => (
          <Card key={week}>
            <h4 className="font-semibold mb-4">Week {week}</h4>
            <div className="space-y-2">
              {weekTasks.map((task) => {
                const Icon = iconMap[task.task_type] || Code;
                return (
                  <div
                    key={task.task_id}
                    className="flex items-center gap-3 py-2"
                  >
                    {task.is_completed ? (
                      <CheckCircle size={24} className="text-[var(--color-success)]" />
                    ) : (
                      <Circle size={24} className="text-[var(--color-text-disabled)]" />
                    )}
                    <Icon size={20} className="text-[var(--color-brand-blue)]" />
                    <div className="flex-1">
                      <p className={`font-medium ${task.is_completed ? 'line-through text-[var(--color-text-secondary)]' : ''}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">{task.estimated_minutes} min</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
