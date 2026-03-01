'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Upload, FileText } from 'lucide-react';

export default function UploadPage() {
  const router = useRouter();
  const { user, setAnalysis, setResumeUploaded, setJdUploaded } = useStore();
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!resumeText.trim() || !jdText.trim()) {
      setError('Please provide both resume and job description content.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/analyses',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('nexura_token')}` },
          body: JSON.stringify({ resume_text: resumeText, jd_text: jdText }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.detail || 'Analysis failed');

      const { analysis_id } = json;
      let pollCount = 0;
      while (pollCount < 40) {
        await new Promise((r) => setTimeout(r, 2000));
        const getRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/analyses/${analysis_id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('nexura_token')}` } }
        );
        const getJson = await getRes.json();
        if (getJson.status === 'complete') {
          setAnalysis(getJson);
          setResumeUploaded(true);
          setJdUploaded(true);
          router.push('/analysis');
          return;
        }
        if (getJson.status === 'failed') throw new Error(getJson.error?.message || 'Analysis failed');
        pollCount++;
      }
      throw new Error('Analysis is taking longer than usual. Please try again.');
    } catch (e: any) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <Card>
      <h3 className="font-semibold mb-4">Step 1 of 2: Upload Your Resume</h3>
      <p className="text-sm text-[var(--color-text-secondary)] mb-4">
        Paste your resume text below, or describe your skills and experience:
      </p>
      <textarea
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        placeholder="Paste resume text or describe your skills, education, projects, certifications..."
        className="w-full h-40 p-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-blue)]"
      />
      <Button onClick={() => setStep(2)} className="w-full mt-4" disabled={!resumeText.trim()}>
        Continue to Job Description
      </Button>
    </Card>
  );

  const renderStep2 = () => (
    <Card>
      <h3 className="font-semibold mb-4">Step 2 of 2: Add the Job Description</h3>
      <p className="text-sm text-[var(--color-text-secondary)] mb-4">
        Paste the job description you want to match against:
      </p>
      <textarea
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste the full job description here..."
        className="w-full h-40 p-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-disabled)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-blue)]"
      />
      {error && <p className="mt-2 text-sm text-[var(--color-error)]">{error}</p>}
      <div className="flex gap-4 mt-4">
        <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
        <Button onClick={handleAnalyze} className="flex-1" loading={loading} disabled={!jdText.trim()}>
          Analyse My Skills
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-8 pb-24">
      <header className="flex items-center gap-4 mb-8">
        <Link href="/dashboard" className="text-[var(--color-text-secondary)]">←</Link>
        <h1 className="text-xl font-bold font-[Poppins]">Upload & Analyse</h1>
      </header>

      {step === 1 ? renderStep1() : renderStep2()}
    </div>
  );
}
