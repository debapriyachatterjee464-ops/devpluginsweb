export const projectTypes = [
  "Custom Plugin",
  "Bug Fix",
  "Plugin Setup",
  "Server System",
  "Long-Term Developer",
  "Other",
] as const;

export const budgetRanges = [
  "$15-$50",
  "$50-$150",
  "$150-$300",
  "$300+",
  "Not sure yet",
] as const;

export type ProjectType = (typeof projectTypes)[number];
export type BudgetRange = (typeof budgetRanges)[number];

export type ContactFormValues = {
  from_name: string;
  from_email: string;
  discord: string;
  project_type: ProjectType | "";
  budget: BudgetRange | "";
  server_version: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type ContactSubmissionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: ContactFormErrors };
