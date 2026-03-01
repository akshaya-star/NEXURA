'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { ScoreGauge } from '@/components/ScoreGauge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export default function AnalysisPage() {
  const router = useRouter();
  const { analysis } = useStore();

  if (!analysis) {
    router.replace('/upload');
    return null;
  }

  const chartData = analysis.technical_gaps?.slice(0, 8).map((g) => ({
    name: g.skill_name.length > 12 ? g.skill_name.slice(0, 12) + '…' : g.skill_name,
    required: g.required_level,
    current: g.current_level,
    gap: g.required_level - g.current_level,
  })) || [];

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex justify-between items-center mb-8">
        <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
        <Link href="/upload" className="text-sm text-[var(--color-brand-blue)]">Re-upload</Link>
      </header>

      <div className="flex flex-col items-center mb-8">
        <ScoreGauge value={analysis.readiness_score} size={160} label="Career Readiness Score" />
        <p className="mt-2 text-[var(--color-text-secondary)]">
          {analysis.readiness_score < 40 ? 'Developing' : analysis.readiness_score < 70 ? 'Employable' : 'Ready'}
        </p>
      </div>

      <Card className="mb-6">
        <h3 className="font-semibold mb-4">Identified Gaps</h3>
        <div className="space-y-2">
          {analysis.technical_gaps?.map((g, i) => (
            <div key={i} className="flex justify-between items-center py-2 border-b border-[var(--color-border)] last:border-0">
              <span>{g.skill_name}</span>
              <span className={`text-xs px-2 py-1 rounded ${
                g.severity === 'high' ? 'bg-[var(--color-error)]/20 text-[var(--color-error)]' :
                g.severity === 'medium' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
                'bg-[var(--color-success)]/20 text-[var(--color-success)]'
              }`}>
                {g.severity}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {chartData.length > 0 && (
        <Card className="mb-6">
          <h3 className="font-semibold mb-4">Skill Level Comparison</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-surface-3)" />
                <XAxis type="number" domain={[0, 10]} stroke="var(--color-text-secondary)" />
                <YAxis dataKey="name" type="category" width={80} stroke="var(--color-text-secondary)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: 'var(--color-surface-1)', border: '1px solid var(--color-border)' }} />
                <Bar dataKey="required" fill="var(--color-brand-gold)" name="Required" radius={[0, 4, 4, 0]} />
                <Bar dataKey="current" fill="var(--color-brand-blue)" name="Current" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {analysis.matched_skills?.length > 0 && (
        <Card className="mb-6">
          <h3 className="font-semibold mb-4 text-[var(--color-success)]">Your Strengths</h3>
          <div className="flex flex-wrap gap-2">
            {analysis.matched_skills.map((s, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-[var(--color-success)]/20 text-[var(--color-success)] text-sm">
                ✓ {s.skill_name}
              </span>
            ))}
          </div>
        </Card>
      )}

      <Link href="/roadmap/config">
        <Button className="w-full">Build My Roadmap →</Button>
      </Link>
    </div>
  );
}
