import { useState } from "react";
import { GraduationCap, Loader2, Lock, Mail, UserPlus } from "lucide-react";
import { api } from "../services/api.js";

const initialForm = {
  username: "",
  email: "",
  password: "",
};

export default function AuthPanel({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const isRegistering = mode === "register";

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      if (isRegistering) {
        await api.register(form);
      }

      const session = await api.login({
        email: form.email,
        password: form.password,
      });

      onAuthenticated(session.access_token, {
        username: session.user?.username || form.username || form.email.split("@")[0],
        email: session.user?.email || form.email,
        id: session.user?.id,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-visual" aria-label="Student management overview">
        <div className="brand-lockup">
          <span className="brand-mark">
            <GraduationCap size={28} />
          </span>
          <div>
            <strong>Student Desk</strong>
            <span>Academic operations</span>
          </div>
        </div>

        <div className="auth-headline">
          <p className="eyebrow">Student Management</p>
          <h1>Run admissions, records, and daily student follow-up from one workspace.</h1>
        </div>

        <div className="feature-grid">
          <div>
            <strong>Secure access</strong>
            <span>JWT-backed login with protected student records.</span>
          </div>
          <div>
            <strong>Live roster</strong>
            <span>Create, update, search, and export students.</span>
          </div>
          <div>
            <strong>Academic view</strong>
            <span>Age bands, cohort counts, and profile context.</span>
          </div>
        </div>
      </section>

      <section className="auth-card" aria-label={isRegistering ? "Register" : "Login"}>
        <div className="auth-tabs" role="tablist" aria-label="Authentication">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <div className="panel-heading">
          <h2>{isRegistering ? "Create account" : "Welcome back"}</h2>
          <p>{isRegistering ? "Add an administrator profile." : "Continue to the dashboard."}</p>
        </div>

        <form onSubmit={submit} className="form-stack">
          {isRegistering && (
            <label>
              <span>Username</span>
              <div className="input-shell">
                <UserPlus size={18} />
                <input
                  required
                  name="username"
                  value={form.username}
                  onChange={updateField}
                  placeholder="admin"
                  autoComplete="username"
                />
              </div>
            </label>
          )}

          <label>
            <span>Email</span>
            <div className="input-shell">
              <Mail size={18} />
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="admin@example.com"
                autoComplete="email"
              />
            </div>
          </label>

          <label>
            <span>Password</span>
            <div className="input-shell">
              <Lock size={18} />
              <input
                required
                minLength={4}
                type="password"
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Password"
                autoComplete={isRegistering ? "new-password" : "current-password"}
              />
            </div>
          </label>

          {status.message && <p className={`notice ${status.type}`}>{status.message}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? <Loader2 className="spin" size={18} /> : <Lock size={18} />}
            {isRegistering ? "Create and login" : "Login"}
          </button>
        </form>

        <p className="api-note">API: {api.baseUrl}</p>
      </section>
    </main>
  );
}
