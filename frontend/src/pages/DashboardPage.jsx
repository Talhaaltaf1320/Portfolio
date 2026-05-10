import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageTransition from "../components/layout/PageTransition";
import {
  createProject,
  deleteProject,
  getContent,
  getContacts,
  getProjects,
  updateContent,
  updateProject,
} from "../services/api";

const defaultForm = { title: "", description: "", stack: "", liveUrl: "", githubUrl: "", featured: false };
const defaultContentForm = {
  heroBadgeText: "",
  heroRoleTitle: "",
  heroTagline: "",
  heroTypingWords: '["Builds modern web apps","Creates recruiter-ready products","Turns ideas into code"]',
  aboutTitle: "",
  aboutSubtitle: "",
  aboutText: "",
  skillsTitle: "",
  skillsSubtitle: "",
  skills: '["React.js","Node.js","Express.js","MongoDB","Tailwind CSS","JavaScript","REST APIs","Git/GitHub"]',
  projectsTitle: "",
  projectsSubtitle: "",
  certificationsTitle: "",
  certificationsSubtitle: "",
  certifications:
    '[{"title":"Full Stack Development Certification","issuer":"NexSkill, Arfa Kareem Tower","year":"2024"}]',
  resumeTitle: "",
  resumeSubtitle: "",
  resumeUrl: "",
  timeline:
    '[{"title":"Computer Science Graduate","institution":"The University of Lahore","year":"2024"},{"title":"Full Stack Development Certification","institution":"NexSkill - Arfa Kareem Tower","year":"2024"}]',
  contactTitle: "",
  contactSubtitle: "",
  contactCtaText: "",
};
const textAreaFields = new Set(["aboutText", "heroTypingWords", "skills", "certifications", "timeline"]);
const jsonFields = new Set(["heroTypingWords", "skills", "certifications", "timeline"]);

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [contentForm, setContentForm] = useState(defaultContentForm);
  const [savingContent, setSavingContent] = useState(false);

  const fetchData = async () => {
    try {
      const [projectRes, contactRes] = await Promise.all([getProjects(), getContacts()]);
      setProjects(projectRes.data);
      setContacts(contactRes.data);
      const { data: content } = await getContent();
      setContentForm((prev) => {
        const next = { ...prev };
        Object.keys(prev).forEach((key) => {
          const value = content[key];
          if (value === undefined || value === null) return;
          next[key] = typeof value === "string" ? value : JSON.stringify(value, null, 2);
        });
        return next;
      });
    } catch {
      toast.error("Failed to load dashboard data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateProject(editingId, form);
        toast.success("Project updated");
      } else {
        await createProject(form);
        toast.success("Project created");
      }
      setForm(defaultForm);
      setEditingId(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const saveContent = async () => {
    try {
      setSavingContent(true);
      for (const [key, rawValue] of Object.entries(contentForm)) {
        let value = rawValue;
        if (jsonFields.has(key) && rawValue.trim()) {
          try {
            value = JSON.parse(rawValue);
          } catch {
            toast.error(`Invalid JSON in ${key}`);
            return;
          }
        }
        await updateContent(key, { value });
      }
      toast.success("Homepage content updated");
    } catch {
      toast.error("Failed to update content");
    } finally {
      setSavingContent(false);
    }
  };

  return (
    <PageTransition>
      <section className="section-container py-12">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            className="rounded-md border border-slate-300 px-4 py-2 dark:border-slate-700"
            onClick={() => {
              localStorage.removeItem("adminToken");
              location.href = "/admin/login";
            }}
          >
            Logout
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-4 text-xl font-semibold">{editingId ? "Edit Project" : "Add Project"}</h2>
            <form className="space-y-3" onSubmit={handleSubmit}>
              {["title", "description", "stack", "liveUrl", "githubUrl"].map((field) => (
                <input
                  key={field}
                  className="w-full rounded-lg border border-slate-300 bg-transparent p-3 capitalize dark:border-slate-700"
                  placeholder={field}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              ))}
              <button className="rounded-md bg-brand-600 px-4 py-2 text-white">{editingId ? "Update" : "Create"}</button>
            </form>
          </div>

          <div className="glass rounded-2xl p-6">
            <h2 className="mb-4 text-xl font-semibold">Contact Submissions</h2>
            <div className="max-h-[400px] space-y-3 overflow-auto">
              {contacts.map((contact) => (
                <div key={contact._id} className="rounded-lg border border-slate-300 p-3 text-sm dark:border-slate-700">
                  <p className="font-semibold">{contact.name}</p>
                  <p>{contact.email}</p>
                  <p>{contact.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 glass rounded-2xl p-6">
          <h2 className="mb-4 text-xl font-semibold">Projects</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <div key={project._id} className="rounded-lg border border-slate-300 p-4 dark:border-slate-700">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
                <div className="mt-3 flex gap-3">
                  <button className="rounded bg-brand-600 px-3 py-1 text-sm text-white" onClick={() => { setEditingId(project._id); setForm(project); }}>
                    Edit
                  </button>
                  <button
                    className="rounded border border-red-500 px-3 py-1 text-sm text-red-500"
                    onClick={async () => {
                      await deleteProject(project._id);
                      fetchData();
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 glass rounded-2xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Advanced Homepage Content Editor</h2>
            <button
              disabled={savingContent}
              className="w-fit rounded-md bg-brand-600 px-4 py-2 text-white disabled:opacity-60"
              onClick={saveContent}
            >
              {savingContent ? "Saving..." : "Save All Sections"}
            </button>
          </div>
          <p className="mb-5 text-sm text-slate-600 dark:text-slate-300">
            JSON-enabled fields: <code>heroTypingWords</code>, <code>skills</code>, <code>certifications</code>, <code>timeline</code>.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {Object.keys(contentForm).map((key) => {
              const isTextArea = textAreaFields.has(key);
              const commonClass =
                "w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700";
              return (
                <label key={key} className="space-y-2">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">{key}</span>
                  {isTextArea ? (
                    <textarea
                      rows={key === "aboutText" ? 5 : 4}
                      className={commonClass}
                      value={contentForm[key]}
                      onChange={(e) => setContentForm({ ...contentForm, [key]: e.target.value })}
                    />
                  ) : (
                    <input
                      className={commonClass}
                      value={contentForm[key]}
                      onChange={(e) => setContentForm({ ...contentForm, [key]: e.target.value })}
                    />
                  )}
                </label>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
