'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PACKAGES } from '@/components/pricing/currency-constants';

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
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const { projectType, message } = buildPrefill(searchParams);
    if (!projectType && !message) return;

    setFormData((prev) => {
      // Apply once while fields are still empty so we don't overwrite user edits
      if (prev.projectType || prev.message) return prev;
      return {
        ...prev,
        projectType: projectType || prev.projectType,
        message: message || prev.message,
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

      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', projectType: '', message: '' });

      // Reset after 3 seconds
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
