'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const schema = z
  .object({
    full_name: z.string().min(2, 'Min 2 characters'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Min 8 characters'),
    confirm_password: z.string(),
  })
  .refine((d) => d.password === d.confirm_password, { message: 'Passwords must match', path: ['confirm_password'] });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [needsOtp, setNeedsOtp] = useState(false);
  const [email, setEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setError('');
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    try {
      const res = await fetch(`${apiUrl}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: data.full_name,
          email: data.email,
          password: data.password,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const d = json?.detail;
        const msg = Array.isArray(d) ? d[0]?.msg : (typeof d === 'string' ? d : json?.error?.message);
        throw new Error(msg || 'Registration failed');
      }

      setEmail(data.email);
      setNeedsOtp(true);
      router.push(`/verify-otp?email=${encodeURIComponent(data.email)}`);
    } catch (e: any) {
      const msg = e?.message || 'Registration failed';
      const isNetworkError = msg.includes('fetch') || msg.includes('Failed to fetch') || msg.includes('NetworkError');
      setError(isNetworkError
        ? 'Cannot connect to backend. Make sure the backend is running: open a terminal and run "py -m uvicorn main:app --port 8000" in the nexura-backend folder.'
        : msg);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-center px-6 py-12">
      <div className="max-w-md mx-auto w-full">
        <div className="flex justify-end mb-4">
          <span className="text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface-2)] px-3 py-1 rounded-full">
            Step 1 of 4
          </span>
        </div>
        <h1 className="text-2xl font-bold font-[Poppins] mb-2">Create Account</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Start your career acceleration journey
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" {...register('full_name')} error={errors.full_name?.message} />
          <Input label="Email" {...register('email')} type="email" error={errors.email?.message} />
          <Input label="Password" {...register('password')} type="password" error={errors.password?.message} />
          <Input label="Confirm Password" {...register('confirm_password')} type="password" error={errors.confirm_password?.message} />
          {error && <p className="text-sm text-[var(--color-error)]">{error}</p>}
          <Button type="submit" className="w-full" loading={isSubmitting}>
            Create My Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
          Already have an account?{' '}
          <Link href="/login" className="text-[var(--color-brand-blue)] hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
