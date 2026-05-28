import React, { useState, useRef } from "react";
import { Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { emptyContactForm } from "../../lib/contactValidation";
import { contactSelectOptions } from "../../data/contact";
import { sendContactEmail } from "../../lib/contactEmail";
import { contactValuesFromForm } from "../../lib/contactFormData";
import type { ContactFormErrors, ContactFormValues } from "../../types/contact";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error when editing field
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setFeedbackMessage("");
    
    // Build values using helper
    const currentValues = contactValuesFromForm(formRef.current);
    
    const result = await sendContactEmail(formRef.current, currentValues);

    setLoading(false);
    if (result.ok) {
      setSuccess(true);
      setFeedbackMessage(result.message);
      setValues(emptyContactForm);
      setErrors({});
    } else {
      setFeedbackMessage(result.message);
      if (result.errors) {
        setErrors(result.errors);
      }
    }
  };

  if (success) {
    return (
      <Card className="border border-amber-500/30 bg-[#1f242c] p-8 text-center space-y-6 animate-in fade-in duration-300 shadow-2xl">
        <div className="mx-auto w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">Project Details Submitted!</h3>
          <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
            {feedbackMessage}
          </p>
        </div>
        <div className="pt-2">
          <Button
            variant="secondary"
            onClick={() => {
              setSuccess(false);
              setFeedbackMessage("");
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative border border-white/10 bg-[#1f242c] p-6 shadow-2xl md:p-8">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
        <input type="hidden" name="name" value={values.from_name} />
        <input type="hidden" name="email" value={values.from_email} />
        <input type="hidden" name="username" value={values.discord} />
        <input type="hidden" name="discord_username" value={values.discord} />
        <input type="hidden" name="price" value={values.budget} />
        <input type="hidden" name="budget_range" value={values.budget} />
        <input type="hidden" name="requirements" value={values.message} />
        <input type="hidden" name="project_requirements" value={values.message} />
        <input type="hidden" name="reply_to" value={values.from_email} />
        <input type="hidden" name="to_email" value="devpluginssofficial@gmail.com" />

        {/* Global Error Banner */}
        {feedbackMessage && !success && (
          <div className="rounded-2xl border border-red-500/10 bg-red-500/[0.02] p-4 flex gap-3 items-start animate-in fade-in duration-200">
            <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-xs text-red-400 leading-relaxed font-medium">
              {feedbackMessage}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="from_name" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Your Name
            </label>
            <input
              id="from_name"
              name="from_name"
              type="text"
              required
              value={values.from_name}
              onChange={handleChange}
              placeholder="e.g. Alex Harrison"
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all ${
                errors.from_name ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.from_name && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.from_name}</span>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="from_email" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Email Address
            </label>
            <input
              id="from_email"
              name="from_email"
              type="email"
              required
              value={values.from_email}
              onChange={handleChange}
              placeholder="e.g. alex@servernetwork.com"
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all ${
                errors.from_email ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.from_email && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.from_email}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Discord username */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="discord" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Discord Username
            </label>
            <input
              id="discord"
              name="discord"
              type="text"
              required
              value={values.discord}
              onChange={handleChange}
              placeholder="e.g. alex_harrison"
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all ${
                errors.discord ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.discord && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.discord}</span>
            )}
          </div>

          {/* Server Version */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="server_version" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Server Version
            </label>
            <input
              id="server_version"
              name="server_version"
              type="text"
              required
              value={values.server_version}
              onChange={handleChange}
              placeholder="e.g. Paper 1.20.4"
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all ${
                errors.server_version ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.server_version && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.server_version}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Project Type */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="project_type" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Project Type
            </label>
            <select
              id="project_type"
              name="project_type"
              required
              value={values.project_type}
              onChange={handleChange}
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all appearance-none ${
                errors.project_type ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23a1a1aa\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")',
                backgroundPosition: "right 1rem center",
                backgroundSize: "1rem",
                backgroundRepeat: "no-repeat",
                paddingRight: "2.5rem",
              }}
            >
              <option value="" disabled className="bg-[#15181d] text-zinc-400">
                Choose a project type...
              </option>
              {contactSelectOptions.projectTypes.map((type) => (
                <option key={type} value={type} className="bg-[#15181d] text-white">
                  {type}
                </option>
              ))}
            </select>
            {errors.project_type && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.project_type}</span>
            )}
          </div>

          {/* Budget Range */}
          <div className="space-y-2 flex flex-col">
            <label htmlFor="budget" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
              Starting Budget Range
            </label>
            <select
              id="budget"
              name="budget"
              required
              value={values.budget}
              onChange={handleChange}
              className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all appearance-none ${
                errors.budget ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23a1a1aa\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")',
                backgroundPosition: "right 1rem center",
                backgroundSize: "1rem",
                backgroundRepeat: "no-repeat",
                paddingRight: "2.5rem",
              }}
            >
              <option value="" disabled className="bg-[#15181d] text-zinc-400">
                Choose a budget range...
              </option>
              {contactSelectOptions.budgetRanges.map((range) => (
                <option key={range} value={range} className="bg-[#15181d] text-white">
                  {range}
                </option>
              ))}
            </select>
            {errors.budget && (
              <span className="text-[11px] text-red-400 font-medium font-mono">{errors.budget}</span>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2 flex flex-col">
          <label htmlFor="message" className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
            Project Scope Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={handleChange}
            placeholder="Describe the plugin idea, commands, permissions, GUI layout behavior, database integration, deadlines, or similar plugin references."
            className={`rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all resize-y ${
              errors.message ? "border-red-500/50" : "border-white/10 hover:border-white/20"
            }`}
          />
          {errors.message && (
            <span className="text-[11px] text-red-400 font-medium font-mono">{errors.message}</span>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Inquiry
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
