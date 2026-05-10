import SectionHeading from "../common/SectionHeading";

export default function About({ aboutText, title, subtitle }) {
  return (
    <section id="about" className="section-container py-20">
      <SectionHeading
        title={title || "About Me"}
        subtitle={subtitle || "A recruiter-focused profile designed to highlight strong engineering potential."}
      />
      <div className="glass rounded-2xl p-6 md:p-8">
        <p className="leading-relaxed text-slate-700 dark:text-slate-200">
          {aboutText ||
            "I am Talha Altaf, a Full Stack Developer passionate about creating modern web applications with excellent user experience and robust backend systems. I hold a Computer Science degree from The University of Lahore and a Full Stack Development Certification from NexSkill (Arfa Kareem Tower). I am actively seeking software engineering opportunities where I can deliver high-impact products and grow with strong teams."}
        </p>
      </div>
    </section>
  );
}
