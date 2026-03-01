'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { BottomNav } from '@/components/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Mic, MicOff } from 'lucide-react';

const SAMPLE_QUESTIONS = [
  'Explain the difference between EC2 and Lambda.',
  'What is the purpose of IAM in AWS?',
  'Describe a challenging project you worked on.',
  'How do you handle conflicting deadlines?',
  'What is your approach to learning new technologies?',
];

export default function InterviewPage() {
  const router = useRouter();
  const { user } = useStore();
  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [recording, setRecording] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  if (!user) {
    router.replace('/');
    return null;
  }

  const q = SAMPLE_QUESTIONS[qIndex];
  const isLast = qIndex === SAMPLE_QUESTIONS.length - 1;

  const handleNext = () => {
    if (answer.trim() || recording) {
      if (isLast) {
        setCompleted(true);
        setScore(7 + Math.floor(Math.random() * 3));
      } else {
        setQIndex(qIndex + 1);
        setAnswer('');
      }
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
        <header className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
          <h1 className="text-xl font-bold font-[Poppins]">AI Mock Interview</h1>
        </header>

        <Card className="p-6 mb-6">
          <h3 className="font-semibold mb-4">Interview Setup</h3>
          <p className="text-[var(--color-text-secondary)] text-sm mb-6">
            Technical interview · 5 questions · ~10 minutes
          </p>
          <p className="text-sm text-[var(--color-text-secondary)] mb-4">
            You can record your answers with the microphone or type them. Questions will be based on your career goals.
          </p>
          <Button onClick={() => setStarted(true)} className="w-full">
            Start Interview
          </Button>
        </Card>
        <BottomNav />
      </div>
    );
  }

  if (completed && score !== null) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
        <header className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
          <h1 className="text-xl font-bold font-[Poppins]">Interview Complete</h1>
        </header>
        <Card featured className="p-8 text-center">
          <p className="text-6xl font-bold font-[Poppins] text-[var(--color-brand-gold)] mb-2">
            {score}/10
          </p>
          <p className="text-[var(--color-text-secondary)] mb-6">Overall Score</p>
          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            Technical: 72% · Communication: 68% · Confidence: 65%
          </p>
          <p className="text-sm mb-8">
            Great job! Keep practicing to improve your score. Focus on filler words and pacing.
          </p>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => { setCompleted(false); setQIndex(0); setScore(null); }}>
              New Interview
            </Button>
            <Link href="/dashboard"><Button>Back to Dashboard</Button></Link>
          </div>
        </Card>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex justify-between items-center mb-6">
        <span className="text-sm text-[var(--color-text-secondary)]">
          Q{qIndex + 1} of {SAMPLE_QUESTIONS.length}
        </span>
        <button onClick={() => setRecording(!recording)} className="p-2 rounded-full bg-[var(--color-surface-2)]">
          {recording ? <MicOff size={24} className="text-[var(--color-error)]" /> : <Mic size={24} />}
        </button>
      </header>

      <Card className="mb-6 p-6">
        <h2 className="text-lg font-semibold mb-6">{q}</h2>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer or use the mic to record..."
          className="w-full h-32 p-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-blue)]"
        />
        <div className="flex gap-4 mt-4">
          {qIndex > 0 && (
            <Button variant="outline" onClick={() => { setQIndex(qIndex - 1); setAnswer(''); }}>
              Previous
            </Button>
          )}
          <Button onClick={handleNext} className="flex-1">
            {isLast ? 'Finish Interview' : 'Next'}
          </Button>
        </div>
      </Card>

      {recording && (
        <div className="fixed bottom-24 left-6 right-6 p-3 rounded-xl bg-[var(--color-error)]/20 text-center text-sm">
          Recording... Tap mic to stop
        </div>
      )}
      <BottomNav />
    </div>
  );
}
