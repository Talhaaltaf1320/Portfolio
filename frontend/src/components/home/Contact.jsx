import { useState } from "react";
import toast from "react-hot-toast";
import SectionHeading from "../common/SectionHeading";
import { submitContact } from "../../services/api";

export default function Contact({ title, subtitle, ctaButtonText }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error("All fields are required");
    try {
      setLoading(true);
      await submitContact(form);
      toast.success("Message sent successfully");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-container py-20">
      <SectionHeading title={title || "Contact"} subtitle={subtitle || "Let's discuss opportunities and collaboration."} />
      <form onSubmit={handleSubmit} className="glass mx-auto max-w-2xl space-y-4 rounded-2xl p-6">
        <input
          className="w-full rounded-lg border border-slate-300 bg-transparent p-3 dark:border-slate-700"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-label="Name"
        />
        <input
          type="email"
          className="w-full rounded-lg border border-slate-300 bg-transparent p-3 dark:border-slate-700"
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-label="Email"
        />
        <textarea
          rows={4}
          className="w-full rounded-lg border border-slate-300 bg-transparent p-3 dark:border-slate-700"
          placeholder="Your message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-label="Message"
        />
        <button disabled={loading} className="rounded-lg bg-brand-600 px-5 py-3 text-white disabled:opacity-50">
          {loading ? "Sending..." : ctaButtonText || "Send Message"}
        </button>
      </form>
    </section>
  );
}
