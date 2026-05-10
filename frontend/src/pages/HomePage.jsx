import { useEffect, useState } from "react";
import PageTransition from "../components/layout/PageTransition";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Skills from "../components/home/Skills";
import Projects from "../components/home/Projects";
import Certifications from "../components/home/Certifications";
import Resume from "../components/home/Resume";
import Contact from "../components/home/Contact";
import SkeletonCards from "../components/layout/SkeletonCards";
import AnimatedBackground from "../components/layout/AnimatedBackground";
import ScrollSlidePanel from "../components/layout/ScrollSlidePanel";
import { getContent, getPublicProjects } from "../services/api";
import { defaultCertifications, defaultSkills, defaultTimeline } from "../data/portfolioData";

const fallbackProjects = [
  {
    _id: "1",
    title: "SaaS Analytics Dashboard",
    description: "A data-rich dashboard with authentication, charts and role-based access.",
    stack: "React, Node.js, MongoDB",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    _id: "2",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce app with cart, payments, and order management.",
    stack: "MERN Stack, JWT",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    _id: "3",
    title: "Job Portal System",
    description: "Recruitment portal with applicant tracking and admin moderation panel.",
    stack: "React, Express, MongoDB",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getPublicProjects();
        setProjects(data.length ? data : fallbackProjects);
        const { data: contentData } = await getContent();
        setContent(contentData || {});
      } catch {
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    document.title = "Talha Altaf | Full Stack Developer";
    const description =
      content.heroTagline ||
      "Talha Altaf is a Full Stack Developer building modern recruiter-focused web experiences.";
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", description);
  }, [content.heroTagline]);

  const parseArray = (value, fallback) => {
    if (!value) return fallback;
    if (Array.isArray(value)) return value;
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  };

  const skills = parseArray(content.skills, defaultSkills);
  const certifications = parseArray(content.certifications, defaultCertifications);
  const timeline = parseArray(content.timeline, defaultTimeline);
  const typingWords = parseArray(content.heroTypingWords, null);

  return (
    <PageTransition>
      <AnimatedBackground />
      <div className="scroll-snap-page">
        <ScrollSlidePanel>
          <Hero
            heroTagline={content.heroTagline}
            badgeText={content.heroBadgeText}
            roleTitle={content.heroRoleTitle}
            typingWords={typingWords}
          />
        </ScrollSlidePanel>
        <ScrollSlidePanel>
          <About aboutText={content.aboutText} title={content.aboutTitle} subtitle={content.aboutSubtitle} />
        </ScrollSlidePanel>
        <ScrollSlidePanel>
          <Skills skills={skills} title={content.skillsTitle} subtitle={content.skillsSubtitle} />
        </ScrollSlidePanel>
        <ScrollSlidePanel>
          {loading ? (
            <SkeletonCards />
          ) : (
            <Projects projects={projects} title={content.projectsTitle} subtitle={content.projectsSubtitle} />
          )}
        </ScrollSlidePanel>
        <ScrollSlidePanel>
          <Certifications
            certifications={certifications}
            title={content.certificationsTitle}
            subtitle={content.certificationsSubtitle}
          />
        </ScrollSlidePanel>
        <ScrollSlidePanel>
          <Resume
            timeline={timeline}
            title={content.resumeTitle}
            subtitle={content.resumeSubtitle}
            resumeUrl={content.resumeUrl}
          />
        </ScrollSlidePanel>
        <ScrollSlidePanel className="pb-16">
          <Contact
            title={content.contactTitle}
            subtitle={content.contactSubtitle}
            ctaButtonText={content.contactCtaText}
          />
        </ScrollSlidePanel>
      </div>
    </PageTransition>
  );
}
