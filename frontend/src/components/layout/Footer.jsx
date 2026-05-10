import SocialLinks from "../common/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 dark:border-slate-800">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-300">
          © {new Date().getFullYear()} Talha Altaf. All rights reserved.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
