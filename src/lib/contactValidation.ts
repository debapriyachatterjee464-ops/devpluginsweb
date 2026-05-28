import {
  budgetRanges,
  type ContactFormErrors,
  type ContactFormValues,
  projectTypes,
} from "../types/contact";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const emptyContactForm: ContactFormValues = {
  from_name: "",
  from_email: "",
  discord: "",
  project_type: "",
  budget: "",
  server_version: "",
  message: "",
};

export function normalizeContactForm(values: ContactFormValues): ContactFormValues {
  return {
    from_name: values.from_name.trim(),
    from_email: values.from_email.trim(),
    discord: values.discord.trim(),
    project_type: values.project_type,
    budget: values.budget,
    server_version: values.server_version.trim(),
    message: values.message.trim(),
  };
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const normalized = normalizeContactForm(values);
  const errors: ContactFormErrors = {};

  if (!normalized.from_name) {
    errors.from_name = "Name is required.";
  }

  if (!normalized.from_email) {
    errors.from_email = "Email is required.";
  } else if (!emailPattern.test(normalized.from_email)) {
    errors.from_email = "Enter a valid email address.";
  }

  if (!normalized.discord) {
    errors.discord = "Discord username is required.";
  }

  if (!normalized.project_type) {
    errors.project_type = "Choose a project type.";
  } else if (!projectTypes.includes(normalized.project_type)) {
    errors.project_type = "Choose a valid project type.";
  }

  if (!normalized.budget) {
    errors.budget = "Choose a budget range.";
  } else if (!budgetRanges.includes(normalized.budget)) {
    errors.budget = "Choose a valid budget range.";
  }

  if (!normalized.server_version) {
    errors.server_version = "Server version is required.";
  }

  if (!normalized.message) {
    errors.message = "Project details are required.";
  } else if (normalized.message.length < 30) {
    errors.message = "Add at least 30 characters of project detail.";
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors) {
  return Object.keys(errors).length > 0;
}
