import { ClipboardCheck } from "lucide-react";
import { Card } from "../ui/Card";
import { projectChecklist, responseExpectation } from "../../data/contact";

export default function ProjectChecklist() {
  return (
    <Card className="border border-white/10 bg-[#1f242c] p-6 space-y-5">
      <div className="flex items-center gap-4">
        <div className="rounded-xl border border-white/5 bg-white/[0.04] p-3 flex items-center justify-center shrink-0">
          <ClipboardCheck className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white tracking-wide">Project Checklist</h3>
          <p className="text-xs text-zinc-300">Help scope your plugin faster</p>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs leading-relaxed text-zinc-300">
          To help define the scope and provide an accurate quote quickly, try to include as many of the following details as possible in your message:
        </p>
        
        <ul className="space-y-2.5 text-xs text-zinc-300">
          {projectChecklist.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="h-[1px] bg-white/5" />

        <p className="text-[11px] leading-relaxed text-zinc-400 italic">
          {responseExpectation}
        </p>
      </div>
    </Card>
  );
}
