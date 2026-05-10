import { Github, Linkedin, Mail, Phone } from "lucide-react";

const links = [
  { href: "https://www.linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "mailto:talha@example.com", icon: Mail, label: "Email" },
  { href: "tel:+920000000000", icon: Phone, label: "Phone" },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {links.map(({ href, icon: Icon, label }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="rounded-full border border-slate-300 p-2 transition hover:-translate-y-1 hover:text-brand-500 dark:border-slate-700"
          aria-label={label}
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
