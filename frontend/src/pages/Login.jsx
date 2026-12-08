import { useState } from "react";
import { api } from "../services/api";
import openBook from "../assets/open-book.svg";

// Page de connexion / inscription (V1 simple).
// "onLogin" est appelee avec l'objet user renvoye par le backend {id, firstName, lastName, email, role}
export default function Login({ onLogin, theme, toggleTheme }) {
  const [mode, setMode] = useState("login"); // "login" ou "register"
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const r = mode === "login"
        ? await api.login({ email: form.email, password: form.password })
        : await api.register({ firstName: form.firstName, lastName: form.lastName, email: form.email, password: form.password });

      // On lit le message d'erreur renvoye par le backend si besoin
      if (!r.ok) {
        let msg = "Erreur de connexion.";
        try { const j = await r.json(); msg = j.message || msg; } catch {}
        setError(msg);
        return;
      }
      const user = await r.json();
      onLogin(user); // remonte l'utilisateur a App.jsx (qui le stocke dans localStorage)
    } catch {
      // Vraie erreur reseau (backend eteint)
      setError("Serveur injoignable. Verifiez que le backend tourne.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={theme === "dark" ? "shell dark auth-shell" : "shell light auth-shell"}>
      <div className="auth-layout">
        {/* Illustration a gauche (accueillante, style Learnthru) */}
        <div className="auth-visual panel pad">
          <div className="auth-brand"><span className="logo-mark">L</span> LearnHub</div>
          <h2 className="auth-visual-title">Apprends à ton rythme.</h2>
          <p className="auth-visual-text">Des cours, du suivi, et une progression claire — au même endroit.</p>
          <div className="auth-illus-wrap">
            <img src={openBook} alt="Livre ouvert" className="auth-illus" />
          </div>
        </div>

        <div className="auth-card panel pad">
          <div className="auth-brand small"><span className="logo-mark">L</span> LearnHub</div>
          <h1 className="auth-title">{mode === "login" ? "Welcome back" : "Creer un compte"}</h1>
          <p className="auth-sub">{mode === "login" ? "Connectez-vous pour continuer." : "Inscrivez-vous pour commencer."}</p>

          <form onSubmit={submit} className="auth-form">
            {mode === "register" && (
              <div className="auth-row">
                <label className="field"><span>Prenom</span><input value={form.firstName} onChange={set("firstName")} required /></label>
                <label className="field"><span>Nom</span><input value={form.lastName} onChange={set("lastName")} required /></label>
              </div>
            )}
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set("email")} required placeholder="vous@exemple.com" /></label>
            <label className="field"><span>Mot de passe</span><input type="password" value={form.password} onChange={set("password")} required placeholder="Votre mot de passe" /></label>

            {error && <div className="auth-error">{error}</div>}

            <button className="btn primary auth-submit" type="submit" disabled={loading}>
              {loading ? "..." : (mode === "login" ? "Se connecter" : "Creer mon compte")}
            </button>
          </form>

          <div className="auth-switch">
            {mode === "login" ? (
              <>Pas de compte ? <button className="link" onClick={() => { setMode("register"); setError(""); }}>Creer un compte</button></>
            ) : (
              <>Deja un compte ? <button className="link" onClick={() => { setMode("login"); setError(""); }}>Se connecter</button></>
            )}
          </div>

          <div className="auth-theme">
            <button className="btn theme-btn" type="button" onClick={toggleTheme}>
              {theme === "dark" ? "☀️ Clair" : "🌙 Sombre"}
            </button>
          </div>

          <div className="auth-hint muted">
            <div>Demo admin : admin@learnhub.com / admin123</div>
            <div>Demo etudiant : sara@test.com / sara123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
