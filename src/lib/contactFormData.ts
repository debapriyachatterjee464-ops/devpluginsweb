import type { ContactFormValues } from "../types/contact";
import { emptyContactForm } from "./contactValidation";

export function contactValuesFromForm(form: HTMLFormElement): ContactFormValues {
  const formData = new FormData(form);

  return {
    ...emptyContactForm,
    from_name: String(formData.get("from_name") ?? ""),
    from_email: String(formData.get("from_email") ?? ""),
    discord: String(formData.get("discord") ?? ""),
    project_type: String(formData.get("project_type") ?? "") as ContactFormValues["project_type"],
    budget: String(formData.get("budget") ?? "") as ContactFormValues["budget"],
    server_version: String(formData.get("server_version") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}
