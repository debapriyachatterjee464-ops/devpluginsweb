export type EmailJsConfig = {
  serviceId: string;
  templateId: string;
  publicKey: string;
};

export function getEmailJsConfig(): EmailJsConfig {
  return {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "",
  };
}

export function isEmailJsConfigured(config = getEmailJsConfig()) {
  return Boolean(config.serviceId && config.templateId && config.publicKey);
}
