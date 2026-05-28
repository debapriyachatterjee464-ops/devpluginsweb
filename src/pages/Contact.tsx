import ContactForm from "../components/contact/ContactForm";
import DiscordCard from "../components/contact/DiscordCard";
import ProjectChecklist from "../components/contact/ProjectChecklist";
import { Badge } from "../components/ui/Badge";
import { AnimatedSection } from "../components/ui/AnimatedSection";
import { pageCopy } from "../lib/constants";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20 space-y-16">
      {/* Page Hero */}
      <AnimatedSection>
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="info">Commission Booking</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-6xl leading-[1.1]">
            {pageCopy.contact.headline}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            {pageCopy.contact.subheadline}
          </p>
        </div>
      </AnimatedSection>

      {/* Main Grid: Form (Left) & Info Cards (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Form: 7 Columns */}
        <div className="lg:col-span-7">
          <AnimatedSection>
            <ContactForm />
          </AnimatedSection>
        </div>

        {/* Discord and Checklist Stack: 5 Columns */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatedSection>
            <DiscordCard />
          </AnimatedSection>
          <AnimatedSection>
            <ProjectChecklist />
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
