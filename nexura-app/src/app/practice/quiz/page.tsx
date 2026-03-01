'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, XCircle } from 'lucide-react';

const SAMPLE_QUESTIONS = [
  { id: 1, question: 'Which AWS service provides serverless compute?', options: ['EC2', 'Lambda', 'S3', 'RDS'], correct: 1 },
  { id: 2, question: 'What does REST stand for?', options: ['Representational State Transfer', 'Remote Execution State Transfer', 'Resource Endpoint Service Type', 'Read Execute Store Transfer'], correct: 0 },
  { id: 3, question: 'Which of these is a NoSQL database?', options: ['MySQL', 'PostgreSQL', 'DynamoDB', 'SQLite'], correct: 2 },
];

export default function QuizPage() {
  const router = useRouter();
  const { user } = useStore();
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  if (!user) {
    router.replace('/');
    return null;
  }

  const q = SAMPLE_QUESTIONS[qIndex];
  if (!q) return null;

  const handleAnswer = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (qIndex < SAMPLE_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      router.push('/practice');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex items-center justify-between mb-8">
        <Link href="/practice" className="text-[var(--color-text-secondary)]">←</Link>
        <span className="text-sm text-[var(--color-text-secondary)]">
          {qIndex + 1} of {SAMPLE_QUESTIONS.length}
        </span>
      </header>

      <Card className="mb-6 p-6">
        <h2 className="text-lg font-semibold mb-6">{q.question}</h2>
        <div className="space-y-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={showResult}
              className={`w-full p-4 rounded-xl text-left font-medium transition-all ${
                showResult
                  ? idx === q.correct
                    ? 'bg-[var(--color-success)]/20 border-2 border-[var(--color-success)]'
                    : idx === selected && idx !== q.correct
                    ? 'bg-[var(--color-error)]/20 border-2 border-[var(--color-error)]'
                    : 'bg-[var(--color-surface-2)]'
                  : 'bg-[var(--color-surface-2)] hover:bg-[var(--color-surface-3)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{opt}</span>
                {showResult && idx === q.correct && <CheckCircle className="text-[var(--color-success)]" />}
                {showResult && idx === selected && idx !== q.correct && <XCircle className="text-[var(--color-error)]" />}
              </div>
            </button>
          ))}
        </div>
        {showResult && (
          <Button onClick={handleNext} className="w-full mt-6">
            {qIndex < SAMPLE_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        )}
      </Card>

      {showResult && qIndex === SAMPLE_QUESTIONS.length - 1 && (
        <Card className="border-l-4 border-l-[var(--color-brand-gold)]">
          <h3 className="font-semibold">Quiz Complete!</h3>
          <p className="text-[var(--color-text-secondary)] mt-1">
            You got {score} out of {SAMPLE_QUESTIONS.length} correct. +{score * 10} XP
          </p>
        </Card>
      )}
    </div>
  );
}
