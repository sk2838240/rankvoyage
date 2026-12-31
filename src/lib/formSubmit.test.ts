import { describe, expect, it } from 'vitest';
import { isPlaceholderEmail, submitViaFormSubmit } from './formSubmit';

describe('isPlaceholderEmail', () => {
  it('flags empty, placeholder, and example.com addresses', () => {
    expect(isPlaceholderEmail('')).toBe(true);
    expect(isPlaceholderEmail('   ')).toBe(true);
    expect(isPlaceholderEmail('YOUR_FORMSUBMIT_EMAIL_PLACEHOLDER@example.com')).toBe(true);
    expect(isPlaceholderEmail('no-at-sign-here')).toBe(true);
    expect(isPlaceholderEmail('someone@example.com')).toBe(true);
  });

  it('accepts real-looking addresses', () => {
    expect(isPlaceholderEmail('hello@rankvoyage.com')).toBe(false);
    expect(isPlaceholderEmail('lead@myagency.io')).toBe(false);
  });
});

describe('submitViaFormSubmit honeypot', () => {
  it('silently accepts bot submissions without any network call', async () => {
    const res = await submitViaFormSubmit('hello@rankvoyage.com', {
      source: 'Contact Now Form',
      honeypot: 'bot-filled-this-field',
      visitorName: 'Spam Bot',
      email: 'bot@spam.example',
      message: 'buy cheap links',
    });
    expect(res.ok).toBe(true);
    expect(res.endpointUsed).toBe('honeypot');
    expect(res.notice).toMatch(/received/i);
  });

  it('treats whitespace-only honeypot values as human', async () => {
    const res = await submitViaFormSubmit('', {
      source: 'Newsletter',
      honeypot: '   ',
      visitorName: 'Newsletter subscriber',
      email: 'sub@rankvoyage.com',
      message: 'signup',
    });
    // Empty recipient falls into the placeholder path (still no network)
    expect(res.isPlaceholderRecipient).toBe(true);
  });
});