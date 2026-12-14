import { Phone } from "lucide-react";

import { business } from "../config/site";

// Floating "call" button, mobile only.
export default function CallButton({ label }: { label: string }) {
  return (
    <a
      href={business.phones[0].href}
      aria-label={`${label} ${business.phones[0].display}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3.5 font-bold text-white shadow-lift md:hidden"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-brand-400 opacity-40" />
      <Phone size={18} />
      {label}
    </a>
  );
}
