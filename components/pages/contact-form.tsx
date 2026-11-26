'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PACKAGES } from '@/components/pricing/currency-constants';
import { trackFunnelEvent } from '@/lib/analytics';

const VALID_PROJECT_TYPES = new Set(['web', 'mobile', 'both', 'ai', 'design', 'other']);

function buildPrefill(searchParams: URLSearchParams) {
  const packageId = searchParams.get('package')?.trim() || '';
  const type = searchParams.get('type')?.trim() || '';
  const currency = searchParams.get('currency')?.trim() || '';

  let projectType = '';
  let message = '';

  if (type === 'custom') {
    projectType = 'other';
    message =
      "I'm interested in a custom engagement outside the standard packages. Here's what I need:\n\n";
  }

  if (packageId) {
    const pkg = PACKAGES.find((p) => p.id === packageId);
    if (pkg) {
      projectType = projectType || 'web';
      const currencyNote = currency ? ` (${currency})` : '';
      message =
        `I'm interested in the ${pkg.name} package${currencyNote}.\n\n` +
        `Looking for: ${pkg.pages}, ${pkg.delivery}.\n\n` +
        `Additional details:\n`;
    }
  }

  // Allow explicit project type override via ?type=web|mobile|...
  if (type && VALID_PROJECT_TYPES.has(type)) {
    projectType = type;
  }

  return { projectType, message };
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    timeline: '',
    source: '',
    message: '',
    ref: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const { projectType, message } = buildPrefill(searchParams);
    const ref = searchParams.get('ref')?.trim() || '';

    setFormData((prev) => {
      if (prev.projectType || prev.message || prev.ref) return prev;
      return {
        ...prev,
        projectType: projectType || prev.projectType,
        message: message || prev.message,
        ref: ref || prev.ref,
      };
    });
  }, [searchParams]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.projectType.trim()) {
      newErrors.projectType = 'Please select a project type';
    }

    if (!formData.budget.trim()) {
      newErrors.budget = 'Please select a budget range';
    }

    if (!formData.timeline.trim()) {
      newErrors.timeline = 'Please select a timeline';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    trackFunnelEvent('contact_start', {
      projectType: formData.projectType,
      budget: formData.budget,
      timeline: formData.timeline,
      ref: formData.ref || undefined,
    });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to send message');
      }

      trackFunnelEvent('contact_submit', {
        projectType: formData.projectType,
        budget: formData.budget,
        timeline: formData.timeline,
        ref: formData.ref || undefined,
      });

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        timeline: '',
        source: '',
        message: '',
        ref: '',
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="lg:col-span-2 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-4xl md:text-5xl font-display">✓</div>
          <h3 className="text-xl md:text-2xl font-display">Message received!</h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Thanks for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
      {/* Name */}
      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          Name *
        </label>
        <Input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Your name"
          className={`${errors.name ? 'border-red-500' : ''}`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          Email *
        </label>
        <Input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="your@email.com"
          className={`${errors.email ? 'border-red-500' : ''}`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      {/* Company */}
      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          Company
        </label>
        <Input
          type="text"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          placeholder="Your company (optional)"
        />
      </div>

      {/* Project Type */}
      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          Project Type *
        </label>
        <select
          value={formData.projectType}
          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
          className={`w-full px-4 py-3 md:py-2 h-10 md:h-9 rounded-lg border bg-background text-base md:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 ${
            errors.projectType ? 'border-red-500' : 'border-foreground/20'
          }`}
        >
          <option value="">Select a project type</option>
          <option value="web">Web Application</option>
          <option value="mobile">Mobile App</option>
          <option value="both">Web & Mobile</option>
          <option value="ai">AI Integration</option>
          <option value="design">Design & UX</option>
          <option value="other">Other</option>
        </select>
        {errors.projectType && (
          <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-base md:text-sm font-medium text-foreground mb-2">
            Budget range *
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className={`w-full px-4 py-3 md:py-2 h-10 md:h-9 rounded-lg border bg-background text-base md:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 ${
              errors.budget ? 'border-red-500' : 'border-foreground/20'
            }`}
          >
            <option value="">Select a range</option>
            <option value="under-5k">Under $5k / ₹4L</option>
            <option value="5k-15k">$5k–$15k / ₹4L–₹12L</option>
            <option value="15k-50k">$15k–$50k / ₹12L–₹40L</option>
            <option value="50k-plus">$50k+ / ₹40L+</option>
            <option value="undecided">Not sure yet</option>
          </select>
          {errors.budget && (
            <p className="text-red-500 text-sm mt-1">{errors.budget}</p>
          )}
        </div>

        <div>
          <label className="block text-base md:text-sm font-medium text-foreground mb-2">
            Timeline *
          </label>
          <select
            value={formData.timeline}
            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
            className={`w-full px-4 py-3 md:py-2 h-10 md:h-9 rounded-lg border bg-background text-base md:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 ${
              errors.timeline ? 'border-red-500' : 'border-foreground/20'
            }`}
          >
            <option value="">Select a timeline</option>
            <option value="asap">ASAP / &lt; 1 month</option>
            <option value="1-3">1–3 months</option>
            <option value="3-6">3–6 months</option>
            <option value="6-plus">6+ months</option>
            <option value="exploring">Just exploring</option>
          </select>
          {errors.timeline && (
            <p className="text-red-500 text-sm mt-1">{errors.timeline}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          How did you hear about us?
        </label>
        <select
          value={formData.source}
          onChange={(e) => setFormData({ ...formData, source: e.target.value })}
          className="w-full px-4 py-3 md:py-2 h-10 md:h-9 rounded-lg border border-foreground/20 bg-background text-base md:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
        >
          <option value="">Select (optional)</option>
          <option value="referral">Referral</option>
          <option value="search">Search / Google</option>
          <option value="linkedin">LinkedIn</option>
          <option value="case-study">Case study / portfolio</option>
          <option value="other">Other</option>
        </select>
      </div>

      {formData.ref && (
        <p className="text-xs font-mono text-muted-foreground">
          Referring project: {formData.ref}
        </p>
      )}

      {/* Message */}
      <div>
        <label className="block text-base md:text-sm font-medium text-foreground mb-2">
          Message *
        </label>
        <Textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your project and what you're looking to achieve"
          rows={6}
          className={`min-h-40 md:min-h-48 ${errors.message ? 'border-red-500' : ''}`}
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
        )}
      </div>

      {errors.form && (
        <p className="text-red-500 text-sm">{errors.form}</p>
      )}

      {/* Submit button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-foreground hover:bg-foreground/90 text-background h-12 md:h-10 text-base md:text-sm rounded-lg"
      >
        {isSubmitting ? 'Sending...' : 'Send message'}
      </Button>

      <p className="text-xs text-muted-foreground/70">
        We respect your privacy. Read our{' '}
        <Link href="/privacy" className="underline hover:text-foreground transition-colors">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
