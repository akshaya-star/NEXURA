'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';

const CAREER_TRACKS = [
  'AWS Cloud Engineer',
  'Full-Stack Developer',
  'Data Scientist',
  'DevOps Engineer',
  'Python Developer',
  'Machine Learning Engineer',
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'te', name: 'Telugu' },
  { code: 'kn', name: 'Kannada' },
  { code: 'bn', name: 'Bengali' },
  { code: 'mr', name: 'Marathi' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, setUser } = useStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    college_name: '',
    degree: 'B.Tech',
    year_of_study: 'Final Year',
    city: '',
    state: '',
    career_goals: [] as string[],
    language_preference: 'en',
  });

  const toggleCareer = (track: string) => {
    setForm((f) => ({
      ...f,
      career_goals: f.career_goals.includes(track)
        ? f.career_goals.filter((c) => c !== track)
        : [...f.career_goals, track],
    }));
  };

  const handleFinish = () => {
    if (user) {
      setUser({
        ...user,
        career_goals: form.career_goals.length ? form.career_goals : ['Full-Stack Developer'],
        language_preference: form.language_preference,
      });
    }
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between mb-8">
          <span className="text-sm text-[var(--color-text-secondary)]">Step {step} of 4</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-2 h-2 rounded-full ${s <= step ? 'bg-[var(--color-brand-blue)]' : 'bg-[var(--color-surface-3)]'}`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold font-[Poppins]">Personal Info</h2>
              <Input label="College/University" value={form.college_name} onChange={(e) => setForm({ ...form, college_name: e.target.value })} />
              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] mb-2">Degree</label>
                <select
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  className="w-full h-14 px-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)]"
                >
                  <option>B.Tech</option>
                  <option>BCA</option>
                  <option>BSc</option>
                  <option>MBA</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] mb-2">Year of Study</label>
                <select
                  value={form.year_of_study}
                  onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}
                  className="w-full h-14 px-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-text-primary)]"
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                  <option>Graduate</option>
                </select>
              </div>
              <Input label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <Button onClick={() => setStep(2)} className="w-full">Next</Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold font-[Poppins]">What&apos;s your dream job?</h2>
              <p className="text-[var(--color-text-secondary)]">Select one or more career tracks</p>
              <div className="grid grid-cols-2 gap-3">
                {CAREER_TRACKS.map((track) => (
                  <Card
                    key={track}
                    hover
                    className={`cursor-pointer ${form.career_goals.includes(track) ? 'ring-2 ring-[var(--color-brand-blue)]' : ''}`}
                    onClick={() => toggleCareer(track)}
                  >
                    <span className="font-medium">{track}</span>
                  </Card>
                ))}
              </div>
              <Button onClick={() => setStep(3)} className="w-full">Next</Button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold font-[Poppins]">NEXURA speaks your language</h2>
              <p className="text-[var(--color-text-secondary)]">Choose your primary language</p>
              <div className="grid grid-cols-2 gap-3">
                {LANGUAGES.map(({ code, name }) => (
                  <Card
                    key={code}
                    hover
                    className={`cursor-pointer ${form.language_preference === code ? 'ring-2 ring-[var(--color-brand-gold)]' : ''}`}
                    onClick={() => setForm({ ...form, language_preference: code })}
                  >
                    <span className="font-medium">{name}</span>
                  </Card>
                ))}
              </div>
              <Button onClick={() => setStep(4)} className="w-full">Next</Button>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold font-[Poppins]">You&apos;re all set!</h2>
              <p className="text-[var(--color-text-secondary)]">
                Stay on track with smart reminders. You can change these anytime in Settings.
              </p>
              <Button onClick={handleFinish} className="w-full">Finish Setup</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
