// @ts-nocheck
"use client";

import { useState, useEffect, useCallback } from 'react';

const CONSENT_LOCAL_STORAGE_KEY = 'cookie_consent';

type ConsentValue = 'accepted' | 'declined' | null;

export const useCookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [consent, setConsent] = useState<ConsentValue>(null);

  useEffect(() => {
    const storedConsent = localStorage.getItem(CONSENT_LOCAL_STORAGE_KEY) as ConsentValue;
    if (storedConsent) {
      setConsent(storedConsent);
      setShowBanner(false);
    } else {
      setShowBanner(true);
      setConsent(null);
    }
  }, []);

  const updateConsent = useCallback((value: 'accepted' | 'declined') => {
    setConsent(value);
    localStorage.setItem(CONSENT_LOCAL_STORAGE_KEY, value);
    setShowBanner(false);
    
    // Example for Google Consent Mode v2
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    
    const consentState = value === 'accepted' ? 'granted' : 'denied';
    
    gtag('consent', 'update', {
      'ad_storage': consentState,
      'analytics_storage': consentState,
      'ad_user_data': consentState,
      'ad_personalization': consentState,
    });

    window.dataLayer.push({
      event: 'consent_updated',
      consent_state: value
    });

  }, []);

  const accept = useCallback(() => {
    updateConsent('accepted');
  }, [updateConsent]);

  const decline = useCallback(() => {
    updateConsent('declined');
  }, [updateConsent]);
  
  const openBanner = useCallback(() => {
    setShowBanner(true);
  }, []);

  return { showBanner, consent, accept, decline, openBanner };
};
