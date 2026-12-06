'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay so it doesn't flash on load
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-3 md:p-6">
      <div className="max-w-4xl mx-auto bg-card border border-foreground/10 rounded-xl p-4 md:p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4">
          <div className="flex-1">
            <p className="hidden md:block font-medium text-foreground mb-1">We value your privacy</p>
            <p className="md:hidden text-xs text-muted-foreground">
              We use cookies for analytics.{' '}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
            </p>
            <p className="hidden md:block text-sm text-muted-foreground leading-relaxed">
              We use cookies and analytics to improve your experience. By accepting, you agree to our use of cookies for analytics purposes. 
              You can opt out at any time. See our{' '}
              <Link href="/privacy" className="underline hover:text-foreground transition-colors">
                Privacy Policy
              </Link>{' '}
              for details. California residents have additional rights under CCPA.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecline}
              className="rounded-full border-foreground/20 hover:bg-foreground/5"
            >
              Decline
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
              className="rounded-full bg-foreground text-background hover:bg-foreground/90"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
