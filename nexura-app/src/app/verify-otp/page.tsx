'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const { setUser, setToken } = useStore();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleVerify() {
    if (otp.length !== 6) return;
    setError('');
    setLoading(true);
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/auth/verify-otp',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.detail || json?.error?.message || 'Invalid OTP');

      const { access_token, user } = json;
      if (typeof window !== 'undefined') localStorage.setItem('nexura_token', access_token);
      setToken(access_token);
      setUser(user);
      router.push('/onboarding');
    } catch (e: any) {
      setError(e.message || 'Invalid code');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-center px-6">
      <div className="max-w-md mx-auto w-full text-center">
        <h1 className="text-2xl font-bold font-[Poppins] mb-2">Verify Email</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          We sent a 6-digit code to {email || 'your email'}
        </p>
        <Input
          placeholder="000000"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          maxLength={6}
          className="text-center text-2xl tracking-[0.5em]"
        />
        {error && <p className="mt-2 text-sm text-[var(--color-error)]">{error}</p>}
        <Button className="w-full mt-6" onClick={handleVerify} loading={loading} disabled={otp.length !== 6}>
          Verify
        </Button>
        <Link href="/register" className="block mt-6 text-sm text-[var(--color-brand-blue)]">
          Change Email
        </Link>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
