import emailjs from "@emailjs/browser";
import type { ContactFormValues, ContactSubmissionResult } from "../types/contact";
import { getEmailJsConfig, isEmailJsConfigured } from "./env";
import {
  hasContactFormErrors,
  normalizeContactForm,
  validateContactForm,
} from "./contactValidation";

export async function sendContactEmail(
  form: HTMLFormElement,
  values: ContactFormValues,
): Promise<ContactSubmissionResult> {
  const normalized = normalizeContactForm(values);
  const errors = validateContactForm(normalized);

  if (hasContactFormErrors(errors)) {
    return {
      ok: false,
      message: "Please fix the highlighted fields before sending.",
      errors,
    };
  }

  const config = getEmailJsConfig();

  if (!isEmailJsConfigured(config)) {
    return {
      ok: false,
      message:
        "Email is not configured yet. Please contact me on Discord instead.",
    };
  }

  try {
    await emailjs.sendForm(config.serviceId, config.templateId, form, {
      publicKey: config.publicKey,
    });

    return {
      ok: true,
      message: "Message sent. I will review the project details and reply soon.",
    };
  } catch {
    return {
      ok: false,
      message: "Message failed. Please contact me on Discord instead.",
    };
  }
}
