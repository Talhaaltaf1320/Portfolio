import SectionHeading from "../common/SectionHeading";
import { defaultTimeline } from "../../data/portfolioData";

export default function Resume({ timeline = defaultTimeline, title, subtitle, resumeUrl }) {
  return (
    <section id="resume" className="section-container py-20">
      <SectionHeading
        title={title || "Resume / CV"}
        subtitle={subtitle || "Education and certifications displayed in a clean timeline format."}
      />
      <div className="grid gap-6 md:grid-cols-[1fr_auto]">
        <div className="space-y-4 border-l-2 border-brand-500/40 pl-5">
          {timeline.map((item) => (
            <div key={item.title} className="glass rounded-xl p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{item.institution}</p>
              <p className="text-xs text-brand-500">{item.year}</p>
            </div>
          ))}
        </div>
        <a
          href={resumeUrl || "/resume.txt"}
          className="h-fit rounded-lg bg-brand-600 px-5 py-3 text-center font-medium text-white transition hover:bg-brand-700"
          download
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
