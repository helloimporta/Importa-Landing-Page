import { ActionError, defineAction } from 'astro:actions';
import { getSecret } from 'astro:env/server';
import { z } from 'astro/zod';
import { Resend } from 'resend';
import { projectEnquiryCopy } from '../content/contact';
import { contactEmail, locales } from '../content/landing';
import { enquiryConfirmation } from '../emails/enquiry-confirmation';

const budgetOptions = projectEnquiryCopy.en.budgetOptions;
const budgetKeys = Object.keys(budgetOptions) as (keyof typeof budgetOptions)[];

export const server = {
  sendEnquiry: defineAction({
    accept: 'form',
    input: z.object({
      locale: z.enum(locales),
      submissionId: z.string().regex(/^[a-f0-9]{32}$/),
      name: z.string().trim().min(1).max(120),
      email: z.email().max(254),
      company: z.string().trim().max(160).nullish(),
      website: z.string().trim().max(2048).pipe(z.url({ protocol: /^https?$/ })).nullish(),
      budget: z.enum(budgetKeys),
      start: z.iso.date().nullish(),
      launch: z.iso.date().nullish(),
      details: z.string().trim().min(1).max(6000),
      contactFax: z.string().max(160).nullish(),
    }),
    handler: async (enquiry) => {
      if (enquiry.contactFax) return;

      const apiKey = getSecret('RESEND_API_KEY')?.trim();
      if (!apiKey) {
        console.error('Project enquiry email is missing RESEND_API_KEY.');
        throw new ActionError({ code: 'SERVICE_UNAVAILABLE' });
      }

      const copy = projectEnquiryCopy[enquiry.locale];
      const fields = [
        [copy.name, enquiry.name],
        [copy.email, enquiry.email],
        [copy.companyName, enquiry.company],
        [copy.website, enquiry.website],
        [copy.budget, copy.budgetOptions[enquiry.budget]],
        [copy.start, enquiry.start],
        [copy.launch, enquiry.launch],
      ];
      const summary = fields
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`);
      const text = [...summary, '', `${copy.details}:`, enquiry.details].join('\n');
      const resend = new Resend(apiKey);
      const from = getSecret('RESEND_FROM_EMAIL')?.trim() || 'Importa <form@importa.pro>';
      const inbox = contactEmail[enquiry.locale];
      const { data, error } = await resend.emails.send({
        from,
        to: inbox,
        replyTo: enquiry.email,
        subject: copy.submissionSubject,
        text,
      }, {
        idempotencyKey: `project-enquiry/${enquiry.locale}/${enquiry.submissionId}`,
      });

      if (error || !data) {
        console.error('Resend could not send the project enquiry.', error?.name);
        throw new ActionError({ code: 'SERVICE_UNAVAILABLE' });
      }

      // The enquiry has already reached Resend even if its confirmation fails.
      try {
        const { data, error } = await resend.emails.send({
          ...enquiryConfirmation(enquiry.locale),
          from,
          to: enquiry.email,
          replyTo: inbox,
        }, {
          idempotencyKey: `project-confirmation/${enquiry.locale}/${enquiry.submissionId}`,
        });
        if (error || !data) {
          console.error('Resend could not send the enquiry confirmation.', error?.name);
        }
      } catch {
        console.error('The enquiry confirmation could not be prepared or sent.');
      }
    },
  }),
};
