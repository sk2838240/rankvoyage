export interface FormSubmitPayload {
  source:
    | 'Concierge Chatbot'
    | 'Connect Popup'
    | 'Contact Now Form'
    | 'Hire Us Brief'
    | 'Newsletter'
    | 'Section Form';
  visitorName: string;
  email: string;
  phone?: string;
  businessName?: string;
  websiteUrl?: string;
  serviceInterest?: string;
  budgetRange?: string;
  message: string;
  /** Extra answers from configurable chatbot questions (label → value). */
  customAnswers?: { label: string; value: string }[];
  /** Hidden honeypot field: bots fill it, humans never see it. */
  honeypot?: string;
}

export interface FormSubmitResponse {
  ok: boolean;
  isPlaceholderRecipient: boolean;
  endpointUsed: string;
  notice: string;
}

export function isPlaceholderEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return (
    !normalized ||
    normalized.includes('placeholder') ||
    normalized.endsWith('@example.com') ||
    normalized.includes('your-email@') ||
    !normalized.includes('@')
  );
}

/**
 * Sends visitor and business lead info via FormSubmit (https://formsubmit.co/ajax/{recipient}).
 * If the recipient email is still the default placeholder, it clearly informs the visitor/owner
 * without silently failing or pretending a production email was dispatched.
 */
export async function submitViaFormSubmit(
  recipientEmail: string,
  payload: FormSubmitPayload
): Promise<FormSubmitResponse> {
  // Honeypot defense: automated bots fill the hidden field; real visitors
  // never see it. Accept silently without dispatching anything.
  if (payload.honeypot && payload.honeypot.trim()) {
    return {
      ok: true,
      isPlaceholderRecipient: false,
      endpointUsed: 'honeypot',
      notice: 'Thanks! Your details were received.'
    };
  }

  const cleanRecipient = recipientEmail.trim();
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(cleanRecipient || 'YOUR_FORMSUBMIT_EMAIL_PLACEHOLDER@example.com')}`;

  if (isPlaceholderEmail(cleanRecipient)) {
    // Simulate quick validation & transparent placeholder report so the user
    // sees exact FormSubmit payload readiness.
    await new Promise((res) => setTimeout(res, 450));
    return {
      ok: true,
      isPlaceholderRecipient: true,
      endpointUsed: endpoint,
      notice:
        'Placeholder Mode Active: Your details were formatted for FormSubmit, and no live email was sent because the FormSubmit recipient is still set to the default placeholder (' +
        (cleanRecipient || 'empty') +
        '). Replace it with your verified email in Admin → Settings to enable live inbox delivery.'
    };
  }

  const customLines = (payload.customAnswers || [])
    .filter((a) => a.value && a.value.trim())
    .map((a) => `${a.label}: ${a.value}`)
    .join('\n');

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `[Rank Voyage — ${payload.source}] Inquiry from ${payload.visitorName}`,
        _template: 'table',
        _captcha: 'false',
        Source_Widget: payload.source,
        Visitor_Name: payload.visitorName,
        Work_Email: payload.email,
        Phone_or_WhatsApp: payload.phone || 'Not provided',
        Business_Name: payload.businessName || 'Not provided',
        Website_URL: payload.websiteUrl || 'Not provided',
        Service_Focus: payload.serviceInterest || 'General Digital Marketing',
        Monthly_Budget_Scope: payload.budgetRange || 'To be discussed',
        Project_Details: payload.message,
        ...(customLines ? { Additional_Answers: customLines } : {})
      })
    });

    if (!response.ok) {
      return {
        ok: false,
        isPlaceholderRecipient: false,
        endpointUsed: endpoint,
        notice: `FormSubmit returned HTTP ${response.status}. If this is a newly added recipient email, remember to click the one-time activation link FormSubmit sends to ${cleanRecipient}.`
      };
    }

    return {
      ok: true,
      isPlaceholderRecipient: false,
      endpointUsed: endpoint,
      notice: `Sent via FormSubmit to ${cleanRecipient}! (Note: First-time FormSubmit emails require clicking FormSubmit's verification link in your inbox.)`
    };
  } catch {
    return {
      ok: false,
      isPlaceholderRecipient: false,
      endpointUsed: endpoint,
      notice:
        'Network request to FormSubmit could not complete from this browser environment. Verify network access and confirm your FormSubmit recipient email in Admin.'
    };
  }
}