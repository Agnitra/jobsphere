'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { loginSchema, LoginFormData } from '@/lib/utils/validations';
import { authApi } from '@/lib/api/auth';
import { useAuthStore } from '@/store/auth.store';
import { useToastStore } from '@/store/ui.store';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { LogoIcon } from '@/components/common/Logo';

export default function LoginPage() {
  const { setAuth } = useAuthStore();
  const { addToast } = useToastStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (formData: LoginFormData) => {
    try {
      const { user, token } = await authApi.login(formData);
      setAuth(user, token);
      addToast({ type: 'success', message: `Welcome back, ${user.name}!` });

      const from = searchParams.get('from');
      router.push(from || `/dashboard/${user.role}`);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string; errors?: string[] } }; message?: string };
      const errorMsg =
        apiErr.response?.data?.message ||
        apiErr.response?.data?.errors?.[0] ||
        apiErr.message ||
        'Invalid email or password.';
      addToast({ type: 'error', message: errorMsg });
    }
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-border bg-background/80 p-5 sm:p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="mb-8 flex flex-col items-center gap-3">
        <Link href="/" className="transition-transform duration-300 hover:scale-105">
          <LogoIcon size={56} />
        </Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your Jobsphere account</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          required
          autoComplete="email"
          {...register('email')}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          required
          autoComplete="current-password"
          {...register('password')}
        />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-muted accent-violet-600"
            />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-sm text-violet-400 transition-colors hover:text-violet-300"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          className="mt-2 w-full"
          isLoading={isSubmitting}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-medium text-violet-400 transition-colors hover:text-violet-300">
          Create one free
        </Link>
      </p>
    </div>
  );
}
