'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  UploadCloud, 
  FileText, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Send, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { careerPositions } from '@/lib/careers-data';

interface ApplicationFormProps {
  selectedPosition?: string;
  onPositionChange?: (pos: string) => void;
}

const CAREERS_INBOX = 'hr@dimensitylabs.com';

export function ApplicationForm({
  selectedPosition,
  onPositionChange,
}: ApplicationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    college: '',
    degree: '',
    graduationYear: '',
    position: selectedPosition || '',
    linkedin: '',
    portfolioUrl: '',
    skills: '',
    introduction: '',
    whyJoin: '',
    consent: false,
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // FormSubmit sends applicants back to /careers?applied=1 after delivering the application.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('applied') === '1') {
      setIsSubmitted(true);
      window.history.replaceState(null, '', '/careers#apply-form');
    }
  }, []);

  // Sync incoming selectedPosition prop if changed externally (e.g. from clicking accordion "Apply")
  useEffect(() => {
    if (selectedPosition) {
      setFormData((prev) => ({ ...prev, position: selectedPosition }));
      // Clear position error if any
      setErrors((prev) => {
        const next = { ...prev };
        delete next.position;
        return next;
      });
    }
  }, [selectedPosition]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handlePositionSelect = (value: string) => {
    setFormData((prev) => ({ ...prev, position: value }));
    if (onPositionChange) {
      onPositionChange(value);
    }
    if (errors.position) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.position;
        return next;
      });
    }
  };

  const validateFile = (file: File): string | null => {
    const allowed = ['.pdf', '.doc', '.docx'];
    const name = file.name.toLowerCase();
    const isValidExtension = allowed.some((ext) => name.endsWith(ext));
    if (!isValidExtension) {
      return 'Please upload a PDF, DOC, or DOCX document.';
    }
    if (file.size > 4 * 1024 * 1024) {
      return 'File size exceeds 4MB limit.';
    }
    return null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const err = validateFile(file);
      if (err) {
        setErrors((prev) => ({ ...prev, resume: err }));
        setResumeFile(null);
      } else {
        setResumeFile(file);
        setErrors((prev) => {
          const next = { ...prev };
          delete next.resume;
          return next;
        });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const err = validateFile(file);
      if (err) {
        setErrors((prev) => ({ ...prev, resume: err }));
        setResumeFile(null);
      } else {
        setResumeFile(file);
        setErrors((prev) => {
          const next = { ...prev };
          delete next.resume;
          return next;
        });
      }
    }
  };

  const removeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Please select the position you are applying for.';
    }

    if (!resumeFile) {
      newErrors.resume = 'Please upload your resume (PDF/DOC/DOCX).';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must agree to continue.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      const firstErrorKey = Object.keys(errors)[0];
      if (firstErrorKey) {
        const el = document.getElementsByName(firstErrorKey)[0];
        if (el) el.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Applications go straight to the HR inbox through FormSubmit (formsubmit.co), as a normal
      // multipart form post so the resume is attached. FormSubmit then sends the applicant back here.
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = `https://formsubmit.co/${CAREERS_INBOX}`;
      form.enctype = 'multipart/form-data';
      form.acceptCharset = 'UTF-8';
      form.style.display = 'none';

      const add = (name: string, value: string) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      };

      add('_subject', `[Internship Application] ${formData.position}: ${formData.fullName}`);
      add('_template', 'table');
      add('_captcha', 'false');
      add('_next', `${window.location.origin}/careers?applied=1#apply-form`);
      add('_honey', '');
      add('Position', formData.position);
      add('Full name', formData.fullName);
      add('email', formData.email);
      add('Phone', formData.phone);
      add('City / Location', formData.city || 'Not provided');
      add('College / University', formData.college || 'Not provided');
      add('Degree / Course', formData.degree || 'Not provided');
      add('Graduation / Current year', formData.graduationYear || 'Not provided');
      add('LinkedIn', formData.linkedin || 'Not provided');
      add('Portfolio / Work URL', formData.portfolioUrl || 'Not provided');
      add('Skills', formData.skills || 'Not provided');
      add('Short introduction', formData.introduction || 'Not provided');
      add('Why join us', formData.whyJoin || 'Not provided');
      add('Consent', formData.consent ? 'Yes' : 'No');

      if (resumeFile) {
        const file = document.createElement('input');
        file.type = 'file';
        file.name = 'attachment';
        const transfer = new DataTransfer();
        transfer.items.add(resumeFile);
        file.files = transfer.files;
        form.appendChild(file);
      }

      document.body.appendChild(form);
      form.submit();
    } catch {
      setIsSubmitting(false);
      setErrors((prev) => ({
        ...prev,
        form: `Something went wrong. Please email your resume to ${CAREERS_INBOX}.`,
      }));
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      college: '',
      degree: '',
      graduationYear: '',
      position: '',
      linkedin: '',
      portfolioUrl: '',
      skills: '',
      introduction: '',
      whyJoin: '',
      consent: false,
    });
    setResumeFile(null);
    setErrors({});
    setIsSubmitted(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Success State View
  if (isSubmitted) {
    return (
      <section id="apply-form" className="py-24 sm:py-32 bg-background relative scroll-mt-12">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="p-8 sm:p-12 rounded-3xl bg-foreground/[0.02] border border-foreground/15 shadow-xl space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Submission Successful
              </span>
              <h3 className="text-3xl sm:text-4xl font-display text-foreground">
                Application received!
              </h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
                Thank you for applying to join Dimensity Labs. Our team will review your application and portfolio carefully and reach out to shortlisted candidates.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={handleResetForm}
                variant="outline"
                className="rounded-full border-foreground/15 text-foreground hover:bg-foreground/5 h-11 px-6 font-medium text-sm flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Submit Another Application</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="apply-form" className="py-24 sm:py-32 bg-background relative scroll-mt-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.05] border border-foreground/10 text-xs font-mono text-muted-foreground">
            <Sparkles className="w-3.5 h-3.5 text-foreground/70" />
            <span>Candidate Application</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display tracking-tight text-foreground">
            Interested in Joining Us?
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Tell us a little about yourself. We&apos;re always interested in meeting people
            who are curious, ambitious, and excited about building meaningful things.
          </p>
        </div>

        {/* Global form error if any */}
        {errors.form && (
          <div className="mb-8 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errors.form}</span>
          </div>
        )}

        {/* Application Form */}
        <form
          onSubmit={handleSubmit}
          className="p-8 sm:p-12 rounded-3xl bg-foreground/[0.02] border border-foreground/10 shadow-sm space-y-8"
          noValidate
        >
          {/* Section: Basic Information */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground pb-2 border-b border-foreground/10">
              01. Personal &amp; Contact Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Full Name <span className="text-rose-400">*</span>
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm ${
                    errors.fullName ? 'border-destructive ring-1 ring-destructive' : ''
                  }`}
                  required
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email Address <span className="text-rose-400">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm ${
                    errors.email ? 'border-destructive ring-1 ring-destructive' : ''
                  }`}
                  required
                />
                {errors.email && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Phone Number <span className="text-rose-400">*</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm ${
                    errors.phone ? 'border-destructive ring-1 ring-destructive' : ''
                  }`}
                  required
                />
                {errors.phone && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* City / Location */}
              <div className="space-y-2">
                <Label htmlFor="city" className="text-sm font-medium text-foreground">
                  City / Location
                </Label>
                <Input
                  id="city"
                  name="city"
                  type="text"
                  placeholder="e.g. San Francisco, CA or Bengaluru, IN"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Section: Academic Background */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground pb-2 border-b border-foreground/10">
              02. Academic Background
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* College / University */}
              <div className="space-y-2">
                <Label htmlFor="college" className="text-sm font-medium text-foreground">
                  College / University
                </Label>
                <Input
                  id="college"
                  name="college"
                  type="text"
                  placeholder="e.g. Stanford University"
                  value={formData.college}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>

              {/* Degree / Course */}
              <div className="space-y-2">
                <Label htmlFor="degree" className="text-sm font-medium text-foreground">
                  Degree / Course
                </Label>
                <Input
                  id="degree"
                  name="degree"
                  type="text"
                  placeholder="e.g. B.Tech Computer Science"
                  value={formData.degree}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>

              {/* Current Year / Graduation Year */}
              <div className="space-y-2">
                <Label htmlFor="graduationYear" className="text-sm font-medium text-foreground">
                  Current / Graduation Year
                </Label>
                <Input
                  id="graduationYear"
                  name="graduationYear"
                  type="text"
                  placeholder="e.g. 2026 or 3rd Year"
                  value={formData.graduationYear}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Section: Role & Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground pb-2 border-b border-foreground/10">
              03. Role &amp; Online Presence
            </h3>

            {/* Position Applying For */}
            <div className="space-y-2">
              <Label htmlFor="position" className="text-sm font-medium text-foreground">
                Position Applying For <span className="text-rose-400">*</span>
              </Label>
              <Select
                value={formData.position}
                onValueChange={handlePositionSelect}
              >
                <SelectTrigger
                  id="position"
                  className={`w-full bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 text-sm focus-visible:ring-foreground/20 ${
                    errors.position ? 'border-destructive ring-1 ring-destructive' : ''
                  }`}
                >
                  <SelectValue placeholder="Select an internship role" />
                </SelectTrigger>
                <SelectContent className="bg-background border border-foreground/10 text-foreground">
                  {careerPositions.map((pos) => (
                    <SelectItem
                      key={pos.id}
                      value={pos.title}
                      className="cursor-pointer focus:bg-foreground/10 text-sm"
                    >
                      {pos.title} ({pos.location})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.position && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.position}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* LinkedIn Profile */}
              <div className="space-y-2">
                <Label htmlFor="linkedin" className="text-sm font-medium text-foreground">
                  LinkedIn Profile
                </Label>
                <Input
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>

              {/* Portfolio / GitHub / Work URL */}
              <div className="space-y-2">
                <Label htmlFor="portfolioUrl" className="text-sm font-medium text-foreground">
                  GitHub / Portfolio / Behance / Work URL
                </Label>
                <Input
                  id="portfolioUrl"
                  name="portfolioUrl"
                  type="url"
                  placeholder="https://github.com/username or portfolio link"
                  value={formData.portfolioUrl}
                  onChange={handleInputChange}
                  className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
                />
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label htmlFor="skills" className="text-sm font-medium text-foreground">
                Key Skills
              </Label>
              <Input
                id="skills"
                name="skills"
                type="text"
                placeholder="e.g. Next.js, TypeScript, Figma, Python, Content Strategy..."
                value={formData.skills}
                onChange={handleInputChange}
                className="bg-foreground/[0.02] border-foreground/15 rounded-xl h-12 focus-visible:ring-foreground/20 text-sm"
              />
            </div>
          </div>

          {/* Section: Narrative Questions */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground pb-2 border-b border-foreground/10">
              04. About You
            </h3>

            {/* Short Introduction */}
            <div className="space-y-2">
              <Label htmlFor="introduction" className="text-sm font-medium text-foreground">
                Short Introduction
              </Label>
              <Textarea
                id="introduction"
                name="introduction"
                rows={3}
                placeholder="Give us a quick summary of your background, passions, and current focus."
                value={formData.introduction}
                onChange={handleInputChange}
                className="bg-foreground/[0.02] border-foreground/15 rounded-xl focus-visible:ring-foreground/20 text-sm leading-relaxed"
              />
            </div>

            {/* Why do you want to join us? */}
            <div className="space-y-2">
              <Label htmlFor="whyJoin" className="text-sm font-medium text-foreground">
                Why do you want to join us?
              </Label>
              <Textarea
                id="whyJoin"
                name="whyJoin"
                rows={3}
                placeholder="What excites you about Dimensity Labs and what do you hope to accomplish during this internship?"
                value={formData.whyJoin}
                onChange={handleInputChange}
                className="bg-foreground/[0.02] border-foreground/15 rounded-xl focus-visible:ring-foreground/20 text-sm leading-relaxed"
              />
            </div>
          </div>

          {/* Section: Resume Upload */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground pb-2 border-b border-foreground/10">
              05. Resume Upload <span className="text-rose-400">*</span>
            </h3>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
              id="resume-upload-input"
            />

            {!resumeFile ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                  isDragging
                    ? 'border-foreground/60 bg-foreground/[0.06]'
                    : errors.resume
                    ? 'border-destructive/60 bg-destructive/[0.02]'
                    : 'border-foreground/15 hover:border-foreground/30 bg-foreground/[0.01] hover:bg-foreground/[0.02]'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-foreground/[0.05] border border-foreground/10 flex items-center justify-center text-foreground/70">
                  <UploadCloud className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    Click to upload or drag &amp; drop your resume
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">
                    Supported formats: PDF, DOC, DOCX (Max size: 4MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-5 rounded-2xl bg-foreground/[0.03] border border-foreground/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {resumeFile.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {formatFileSize(resumeFile.size)}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={removeFile}
                  className="text-muted-foreground hover:text-foreground h-9 w-9 p-0 rounded-full"
                  aria-label="Remove uploaded resume"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}

            {errors.resume && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.resume}</span>
              </p>
            )}
          </div>

          {/* Section: Consent Checkbox */}
          <div className="pt-2 space-y-3">
            <div className="flex items-start gap-3">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) => {
                  setFormData((prev) => ({ ...prev, consent: checked === true }));
                  if (errors.consent && checked === true) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.consent;
                      return next;
                    });
                  }
                }}
                className="mt-1"
              />
              <Label
                htmlFor="consent"
                className="text-xs sm:text-sm text-foreground/80 leading-relaxed cursor-pointer font-normal"
              >
                I confirm that the information provided is accurate and agree to be contacted regarding internship opportunities. <span className="text-rose-400">*</span>
              </Label>
            </div>

            {errors.consent && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.consent}</span>
              </p>
            )}
          </div>

          {/* Submit CTA */}
          <div className="pt-4 border-t border-foreground/10">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium px-8 h-12 text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Application...</span>
                </>
              ) : (
                <>
                  <span>Submit Application</span>
                  <Send className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
