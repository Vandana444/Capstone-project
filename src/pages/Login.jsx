import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const { login, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form.email, form.password);

      if (res.ok) {
        const user = res.user;

        // ✅ restore previous location (with dates + bookNow)
        const redirectTo = loc.state?.from || 
          (user?.role === "Admin" ? "/admin" : "/hotels");

        toast.success(
          user?.role === "Admin" ? "Welcome Admin!" : "Welcome Guest!"
        );

        // ✅ pass the state back (dates, bookNow)
        nav(redirectTo, { replace: true, state: loc.state });
      } else {
        toast.error(res.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Login failed");
    }
  };

  return (
    <div
      className="hero"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80")',
      }}
    >
      <div className="inner">
        <div
          className="container"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <form
            onSubmit={submit}
            className="form-box"
            style={{ width: "420px", background: "rgba(255,255,255,.98)" }}
          >
            <h2 style={{ marginTop: 0, color: "var(--brand)" }}>Login</h2>
            <p className="subtitle" style={{ marginTop: "-.4rem" }}>
              Access booking & payments
            </p>

            <div style={{ marginTop: "1rem" }}>
              <input
                className="input"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div style={{ marginTop: "1rem" }}>
              <input
                className="input"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button
              className="btn"
              style={{ marginTop: "1.2rem", width: "100%" }}
              disabled={loading}
            >
              {loading ? "Signing in…" : "Login"}
            </button>

            <p style={{ marginTop: "1rem", textAlign: "center" }}>
              New here?{" "}
              <Link
                to="/register"
                style={{ color: "#2563eb", fontWeight: "500" }}
              >
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
