'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import SaveJobButton from '@/components/jobs/SaveJobButton';
import RelativeTime from '@/components/common/RelativeTime';
import { Job } from '@/types';
import { formatSalary, formatDate, cn } from '@/lib/utils';
import { applySchema, ApplyFormData } from '@/lib/utils/validations';
import { useModalStore, useToastStore } from '@/store/ui.store';
import { useAuthStore } from '@/store/auth.store';
import { useApplyToJob } from '@/lib/hooks/useApplications';
import {
  MapPin,
  Clock,
  Users,
  DollarSign,
  ArrowLeft,
  ExternalLink,
  Send,
  CheckCircle,
  Building2,
} from 'lucide-react';

const COMPANY_COLORS = [
  'from-violet-600/30 to-purple-600/30',
  'from-blue-600/30 to-cyan-600/30',
  'from-emerald-600/30 to-teal-600/30',
];

function ApplyModal({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const { closeModal } = useModalStore();
  const { addToast } = useToastStore();
  const applyToJob = useApplyToJob();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ApplyFormData>({ resolver: zodResolver(applySchema) });

  const onSubmit = async (data: ApplyFormData) => {
    try {
      await applyToJob.mutateAsync({ jobId, ...data });
      addToast({ type: 'success', message: `Applied to ${jobTitle}!` });
      reset();
      closeModal();
    } catch {
      addToast({ type: 'error', message: 'Unable to submit your application.' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <label className="text-sm font-medium text-muted-foreground">Cover Letter</label>
        <textarea
          {...register('coverLetter')}
          rows={6}
          placeholder="Tell us why you're a great fit for this role..."
          className="mt-1.5 w-full resize-none rounded-lg border border-border/60 bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        {errors.coverLetter && (
          <p className="mt-1 text-xs text-red-400">{errors.coverLetter.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-muted-foreground">Resume URL (optional)</label>
        <input
          {...register('resumeUrl')}
          type="url"
          placeholder="https://your-resume.com/resume.pdf"
          className="mt-1.5 w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        {errors.resumeUrl && <p className="mt-1 text-xs text-red-400">{errors.resumeUrl.message}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" className="flex-1" onClick={closeModal}>
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1"
          isLoading={isSubmitting || applyToJob.isPending}
          leftIcon={<Send className="h-4 w-4" />}
        >
          Submit Application
        </Button>
      </div>
    </form>
  );
}

export default function JobDetailClient({ job }: { job: Job }) {
  const { isOpen, type, closeModal, openModal } = useModalStore();
  const { isAuthenticated, hasHydrated } = useAuthStore();
  const { addToast } = useToastStore();

  const handleApply = () => {
    if (!hasHydrated || !isAuthenticated) {
      addToast({ type: 'info', message: 'Please sign in to apply.' });
      return;
    }

    if (job.source === 'adzuna' && job.sourceUrl) {
      window.open(job.sourceUrl, '_blank', 'noopener,noreferrer');
      addToast({ type: 'success', message: 'Redirecting to application website...' });
      return;
    }

    openModal('apply');
  };

  const colorIndex = job.company.id.charCodeAt(1) % COMPANY_COLORS.length;

  return (
    <>
      <Modal
        isOpen={isOpen && type === 'apply'}
        onClose={closeModal}
        title={`Apply to ${job.title}`}
        description={`at ${job.company.name}`}
        size="lg"
      >
        <ApplyModal jobId={job.id} jobTitle={job.title} />
      </Modal>

      {/* Mobile Sticky bottom Apply CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-35 border-t border-border bg-background/90 backdrop-blur-md p-4 flex items-center justify-between gap-4 lg:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{job.title}</p>
          <p className="truncate text-xs text-muted-foreground">{job.company.name}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <SaveJobButton jobId={job.id} />
          <Button
            size="md"
            onClick={handleApply}
            leftIcon={<Send className="h-4 w-4" />}
            className="px-6 py-2.5 shadow-sm"
          >
            Apply Now
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 pb-28 sm:px-6 lg:px-8 lg:pb-10">
        <Link
          href="/jobs"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-violet-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-background/60 p-6">
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    'flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-bold text-foreground',
                    COMPANY_COLORS[colorIndex]
                  )}
                >
                  {job.company.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-2xl font-bold leading-tight text-foreground">{job.title}</h1>
                  <p className="mt-1 text-muted-foreground">
                    <span className="font-medium text-muted-foreground">{job.company.name}</span>
                    {' · '}
                    {job.company.industry}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="purple">{job.type.replace('-', ' ')}</Badge>
                    <Badge variant="default">{job.experienceLevel}</Badge>
                    {job.isFeatured ? (
                      <Badge variant="info" dot>
                        Featured
                      </Badge>
                    ) : null}
                  </div>
                </div>
                <div className="shrink-0">
                  <SaveJobButton jobId={job.id} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: MapPin, text: job.location },
                  { icon: Users, text: `${job.applicantsCount} applicants` },
                  { icon: Clock, text: <RelativeTime date={job.postedAt} /> },
                  {
                    icon: DollarSign,
                    text: formatSalary(job.salaryMin, job.salaryMax, job.currency),
                  },
                ].map(({ icon: Icon, text }, index) => (
                  <div key={index} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                    <span className="truncate">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">About the Role</h2>
              <div className="prose prose-invert prose-sm max-w-none">
                {job.description.split('\n').map((paragraph) => (
                  <p key={paragraph} className="mb-3 leading-relaxed text-muted-foreground last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">Requirements</h2>
              <ul className="space-y-2.5">
                {job.requirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">Responsibilities</h2>
              <ul className="space-y-2.5">
                {job.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <div className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    {responsibility}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-muted px-3 py-1 text-sm text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleApply}
                  leftIcon={<Send className="h-4 w-4" />}
                >
                  Apply Now
                </Button>
                {job.deadline && (
                  <p className="mt-3 text-center text-xs text-muted">
                    Deadline: {formatDate(job.deadline)}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-border bg-background/60 p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Building2 className="h-4 w-4 text-violet-400" />
                  About the Company
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Industry</span>
                    <span className="text-muted-foreground">{job.company.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Company size</span>
                    <span className="text-muted-foreground">{job.company.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Location</span>
                    <span className="text-muted-foreground">{job.company.location}</span>
                  </div>
                </div>
                {job.company.description && (
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    {job.company.description}
                  </p>
                )}
                {job.company.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center gap-1.5 text-xs text-violet-400 transition-colors hover:text-violet-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Visit website
                  </a>
                )}
              </div>

              <div className="rounded-2xl border border-border bg-background/60 p-5">
                <h3 className="mb-4 text-sm font-semibold text-foreground">Job Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Type</span>
                    <Badge variant="success" size="sm">
                      {job.type.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Experience</span>
                    <span className="capitalize text-muted-foreground">{job.experienceLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Salary</span>
                    <span className="text-xs font-medium text-emerald-400">
                      {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Posted</span>
                    <span className="text-muted-foreground">{formatDate(job.postedAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
