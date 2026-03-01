'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Sparkles } from 'lucide-react';

const LANGUAGES = ['Python', 'JavaScript', 'Java', 'C++', 'SQL'];

export default function DebugPage() {
  const router = useRouter();
  const { user } = useStore();
  const [language, setLanguage] = useState('Python');
  const [code, setCode] = useState('');
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    error_detected: boolean;
    error_type?: string;
    error_line?: number;
    error_explanation?: string;
    root_cause?: string;
    analogy?: string;
    fixed_code?: string;
    no_error_analysis?: string;
  } | null>(null);

  if (!user) {
    router.replace('/');
    return null;
  }

  const handleSubmit = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/debug',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('nexura_token')}`,
          },
          body: JSON.stringify({
            language: language.toLowerCase(),
            code,
            problem_description: problem || undefined,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.detail || 'Debug failed');
      setResult(json);
    } catch (e: any) {
      setResult({
        error_detected: false,
        no_error_analysis: e.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex items-center gap-4 mb-6">
        <Link href="/practice" className="text-[var(--color-text-secondary)]">←</Link>
        <h1 className="text-xl font-bold font-[Poppins]">Debug My Code</h1>
      </header>

      <div className="flex gap-2 mb-4 overflow-x-auto">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${
              language === lang ? 'bg-[var(--color-brand-blue)] text-white' : 'bg-[var(--color-surface-2)]'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste your code here..."
        className="w-full h-48 p-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-blue)] mb-4"
      />

      <input
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="Describe your problem (optional)"
        className="w-full p-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)] mb-4"
      />

      <Button onClick={handleSubmit} className="w-full mb-6" loading={loading} disabled={!code.trim()}>
        <Sparkles size={20} className="inline mr-2" />
        Explain This Code
      </Button>

      {result && (
        <div className="space-y-4">
          <Card className={result.error_detected ? 'border-l-4 border-l-[var(--color-error)]' : 'border-l-4 border-l-[var(--color-success)]'}>
            <h3 className="font-semibold mb-2">
              {result.error_detected ? 'Error Found' : 'No errors detected'}
            </h3>
            {result.error_type && (
              <p className="text-sm text-[var(--color-error)] mb-2">
                {result.error_type} {result.error_line && `at line ${result.error_line}`}
              </p>
            )}
            {result.error_explanation && (
              <p className="text-[var(--color-text-primary)] mb-2">{result.error_explanation}</p>
            )}
            {result.root_cause && (
              <p className="text-sm text-[var(--color-text-secondary)] italic mb-2">{result.root_cause}</p>
            )}
            {result.analogy && (
              <p className="text-sm text-[var(--color-brand-gold)] border-l-2 border-[var(--color-brand-gold)] pl-3">
                {result.analogy}
              </p>
            )}
            {result.no_error_analysis && !result.error_detected && (
              <p className="text-[var(--color-text-primary)]">{result.no_error_analysis}</p>
            )}
          </Card>

          {result.fixed_code && (
            <Card>
              <h3 className="font-semibold mb-2">How to fix it</h3>
              <pre className="p-4 rounded-lg bg-[var(--color-surface-2)] overflow-x-auto text-sm font-mono whitespace-pre-wrap">
                {result.fixed_code}
              </pre>
              <button
                onClick={() => navigator.clipboard.writeText(result.fixed_code!)}
                className="mt-2 text-sm text-[var(--color-brand-blue)]"
              >
                Copy Fixed Code
              </button>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
