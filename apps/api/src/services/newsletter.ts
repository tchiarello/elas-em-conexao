import type { Env } from '../types';
import { createResend } from './resend';

type SubscribeToNewsletterInput = {
  email: string;
  firstName?: string;
  lastName?: string;
};

export async function subscribeToNewsletter(
  env: Env,
  { email, firstName, lastName }: SubscribeToNewsletterInput,
) {
  const resend = createResend(env.RESEND_API_KEY);

  const { data: contact, error: contactError } = await resend.contacts.create({
    email,
    firstName,
    lastName,
    unsubscribed: false,
  });

  if (contactError) {
    throw contactError;
  }

  if (!contact?.id) {
    throw new Error('Resend did not return a contact ID');
  }

  const { error: segmentError } = await resend.contacts.segments.add({
    email,
    segmentId: env.RESEND_NEWSLETTER_SEGMENT_ID,
  });

  if (segmentError) {
    throw segmentError;
  }

  return contact;
}
