'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password required'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const { setUser, setToken } = useStore();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setError('');
    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.detail || json?.error?.message || 'Login failed');

      const { access_token, user } = json;
      if (typeof window !== 'undefined') localStorage.setItem('nexura_token', access_token);
      setToken(access_token);
      setUser(user as any);
      router.push('/dashboard');
    } catch (e: any) {
      setError(e.message || 'Invalid email or password');
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-center px-6">
      <div className="max-w-md mx-auto w-full">
        <h1 className="text-2xl font-bold font-[Poppins] mb-2">Log In</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Enter your credentials to access NEXURA
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" {...register('email')} type="email" error={errors.email?.message} />
          <Input label="Password" {...register('password')} type="password" error={errors.password?.message} />
          {error && <p className="text-sm text-[var(--color-error)]">{error}</p>}
          <Button type="submit" className="w-full" loading={isSubmitting}>
            Log In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link href="/forgot-password" className="text-[var(--color-brand-blue)] hover:underline">
            Forgot Password?
          </Link>
        </p>
        <p className="mt-4 text-center text-sm text-[var(--color-text-secondary)]">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-[var(--color-brand-blue)] hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
