'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function RoadmapConfigPage() {
  const router = useRouter();
  const { analysis, setRoadmap } = useStore();
  const [duration, setDuration] = useState(30);
  const [commitment, setCommitment] = useState(60);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/roadmaps',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('nexura_token')}`,
          },
          body: JSON.stringify({
            analysis_id: analysis?.analysis_id || 'mock',
            duration_days: duration,
            daily_commitment_minutes: commitment,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.detail || 'Failed to generate roadmap');

      const roadmapRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/roadmaps/${json.roadmap_id}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('nexura_token')}` } }
      );
      const roadmapData = await roadmapRes.json();
      setRoadmap(roadmapData);
      router.push('/roadmap');
    } catch (e: any) {
      alert(e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex items-center gap-4 mb-8">
        <Link href="/analysis" className="text-[var(--color-text-secondary)]">←</Link>
        <h1 className="text-xl font-bold font-[Poppins]">Build Your Plan</h1>
      </header>

      <Card className="mb-6 p-6">
        <h3 className="font-semibold mb-4">Plan Duration</h3>
        <div className="flex gap-4">
          <button
            onClick={() => setDuration(30)}
            className={`flex-1 py-3 rounded-xl font-medium ${duration === 30 ? 'btn-gradient text-white' : 'bg-[var(--color-surface-2)]'}`}
          >
            30 Days
          </button>
          <button
            onClick={() => setDuration(60)}
            className={`flex-1 py-3 rounded-xl font-medium ${duration === 60 ? 'btn-gradient text-white' : 'bg-[var(--color-surface-2)]'}`}
          >
            60 Days
          </button>
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <h3 className="font-semibold mb-4">Daily Commitment</h3>
        <div className="flex flex-wrap gap-2">
          {[30, 60, 90, 120].map((m) => (
            <button
              key={m}
              onClick={() => setCommitment(m)}
              className={`px-4 py-2 rounded-xl ${commitment === m ? 'bg-[var(--color-brand-blue)] text-white' : 'bg-[var(--color-surface-2)]'}`}
            >
              {m === 30 ? '30 min' : m === 60 ? '1 hour' : m === 90 ? '1.5 hrs' : '2+ hrs'}
            </button>
          ))}
        </div>
      </Card>

      <p className="text-[var(--color-text-secondary)] text-sm mb-6">
        Your plan will cover {Math.ceil((analysis?.technical_gaps?.length || 5) * 1.5)} topics across {Math.ceil(duration / 7)} weeks.
      </p>

      <Button onClick={handleGenerate} className="w-full" loading={loading}>
        Generate My Roadmap
      </Button>
    </div>
  );
}
