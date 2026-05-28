import { proofItems } from "../../data/proof";
import { Card } from "../ui/Card";
import { ShieldCheck, Layers, Wrench, FileText, HelpCircle } from "lucide-react";

export default function ProofBar() {
  // Give each proof item a specific icon for premium look
  const icons = [
    <ShieldCheck className="h-6 w-6 text-amber-400" />,
    <Layers className="h-6 w-6 text-yellow-400" />,
    <Wrench className="h-6 w-6 text-amber-400" />,
    <FileText className="h-6 w-6 text-yellow-400" />,
    <HelpCircle className="h-6 w-6 text-amber-400" />,
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <Card className="p-0 border border-white/10 overflow-hidden bg-[#1f242c]">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {proofItems.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start gap-3 p-6 md:p-8 hover:bg-white/[0.01] transition-colors"
            >
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/5">
                {icons[idx] || <ShieldCheck className="h-6 w-6 text-amber-400" />}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white tracking-wide">
                  {item.label}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
