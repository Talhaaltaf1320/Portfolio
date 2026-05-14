import { Github, Linkedin, Mail, Phone, Instagram } from "lucide-react";

const links = [
  { href: "https://www.linkedin.com/in/Talha--Altaf", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/Talhaaltaf1320", icon: Github, label: "GitHub" },
  { href: "https://instagram.com/talhah683", icon: Instagram, label: "Instagram" },
  { href: "mailto:talha.altaf1320@gmail.com", icon: Mail, label: "Email" },
  { href: "tel:+923104980736", icon: Phone, label: "Phone" },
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
