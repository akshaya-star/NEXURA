'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/auth/forgot-password',
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }
      );
      if (!res.ok) throw new Error('Failed to send reset email');
      setSent(true);
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-center px-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold font-[Poppins] mb-4">Check your email</h1>
          <p className="text-[var(--color-text-secondary)] mb-8">
            We&apos;ve sent a password reset link to {email}
          </p>
          <Link href="/login"><Button className="w-full">Back to Log In</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-center px-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold font-[Poppins] mb-2">Forgot Password?</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Enter your email and we&apos;ll send you a reset link
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          {error && <p className="text-sm text-[var(--color-error)]">{error}</p>}
          <Button type="submit" className="w-full">Send Reset Link</Button>
        </form>
        <Link href="/login" className="block mt-6 text-center text-sm text-[var(--color-brand-blue)]">
          Back to Log In
        </Link>
      </div>
    </div>
  );
}
