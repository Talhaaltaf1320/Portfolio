import SectionHeading from "../common/SectionHeading";
import { defaultCertifications } from "../../data/portfolioData";



export default function Certifications({ certifications = defaultCertifications, title, subtitle }) {
  return (
    <section id="certifications" className="section-container py-20">
      <SectionHeading
        title={title || "Certifications"}
        subtitle={subtitle || "Verified technical training aligned with industry requirements."}
      />
      <div className="space-y-4">
        {certifications.map((cert) => (
          <div key={cert.title} className="glass rounded-xl p-5">
            <h3 className="font-semibold">{cert.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{cert.issuer}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-brand-500">{cert.year}</p>
              <a
                href={cert.downloadUrl || "/certification.pdf"}
                download
                className="rounded-md border border-brand-500/40 px-3 py-1.5 text-xs font-medium text-brand-500 transition hover:bg-brand-500 hover:text-white"
              >
                Download Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
