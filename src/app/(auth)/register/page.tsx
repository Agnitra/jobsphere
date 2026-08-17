'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { registerSchema, RegisterFormData } from '@/lib/utils/validations';
import { authApi } from '@/lib/api/auth';
import { useAuthStore } from '@/store/auth.store';
import { useToastStore } from '@/store/ui.store';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { LogoIcon } from '@/components/common/Logo';

export default function RegisterPage() {
  const { setAuth } = useAuthStore();
  const { addToast } = useToastStore();
  const router = useRouter();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'seeker' },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = form;
  const selectedRole = useWatch({ control, name: 'role' });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const { user, token } = await authApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      });

      setAuth(user, token);
      addToast({ type: 'success', message: `Welcome to Jobsphere, ${user.name}!` });
      router.push(`/dashboard/${user.role}`);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string; errors?: string[] } }; message?: string };
      const errorMsg =
        apiErr.response?.data?.message ||
        apiErr.response?.data?.errors?.[0] ||
        apiErr.message ||
        'Unable to create your account. Please try again.';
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
          <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join 2 million professionals on Jobsphere</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <p className="mb-2 text-sm font-medium text-muted-foreground">
            I am a <span className="text-red-400">*</span>
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(['seeker', 'recruiter'] as const).map((role) => (
              <label
                key={role}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all',
                  selectedRole === role
                    ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                    : 'border-border/60 bg-muted/40 text-muted-foreground hover:border-slate-600'
                )}
              >
                <input type="radio" value={role} {...register('role')} className="sr-only" />
                <span className="text-sm font-medium capitalize">{role}</span>
                <span className="text-xs opacity-70">
                  {role === 'seeker' ? "I'm looking for work" : "I'm hiring talent"}
                </span>
              </label>
            ))}
          </div>
          {errors.role && <p className="mt-1 text-xs text-red-400">{errors.role.message}</p>}
        </div>

        <Input
          label="Full Name"
          placeholder="Alex Johnson"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.name?.message}
          required
          autoComplete="name"
          {...register('name')}
        />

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
          placeholder="Min. 8 characters"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          required
          autoComplete="new-password"
          {...register('password')}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="Repeat your password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword?.message}
          required
          autoComplete="new-password"
          {...register('confirmPassword')}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isSubmitting}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Create Account
        </Button>

        <p className="text-center text-xs text-muted">
          By creating an account you agree to our{' '}
          <Link href="/terms" className="text-violet-400 hover:text-violet-300">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-violet-400 hover:text-violet-300">
            Privacy Policy
          </Link>
          .
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-violet-400 transition-colors hover:text-violet-300">
          Sign in
        </Link>
      </p>
    </div>
  );
}
