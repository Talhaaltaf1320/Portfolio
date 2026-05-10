import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginAdmin } from "../services/api";
import PageTransition from "../components/layout/PageTransition";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await loginAdmin(form);
      localStorage.setItem("adminToken", data.token);
      toast.success("Logged in successfully");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <section className="section-container flex min-h-[80vh] items-center justify-center py-16">
        <form onSubmit={handleSubmit} className="glass w-full max-w-md space-y-4 rounded-2xl p-6">
          <h1 className="text-2xl font-semibold">Admin Login</h1>
          <input
            type="email"
            className="w-full rounded-lg border border-slate-300 bg-transparent p-3 dark:border-slate-700"
            placeholder="Admin email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            className="w-full rounded-lg border border-slate-300 bg-transparent p-3 dark:border-slate-700"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button disabled={loading} className="w-full rounded-lg bg-brand-600 py-3 text-white">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </section>
    </PageTransition>
  );
}
