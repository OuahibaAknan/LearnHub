import { NAV } from "./Sidebar";

const STUDENT_LABEL = { dashboard: "Tableau de bord", courses: "Mes Cours", enroll: "Mes Inscriptions" };

export default function Topbar({ page, onNew, theme, toggleTheme, user, onLogout, isAdmin }) {
  const base = NAV.find(n => n[0] === page)?.[1];
  const label = (!isAdmin && STUDENT_LABEL[page]) ? STUDENT_LABEL[page] : base;
  // Les actions de creation sont reservees a l'admin
  const action = isAdmin ? { courses: ["Nouveau cours", "course"], categories: ["Nouvelle categorie", "category"], learners: ["Nouvel apprenant", "learner"] }[page] : null;
  return (
    <header className="topbar">
      <div className="crumbs">LearnHub <i>/</i> <b>{label}</b></div>
      <div className="topbar-right">
        {/* Bouton clair/sombre : bascule le theme et l'icone change */}
        <button className="btn theme-btn" onClick={toggleTheme} title="Changer le theme">
          {theme === "dark" ? "☀️ Clair" : "🌙 Sombre"}
        </button>
        {action && <button className="btn primary" onClick={() => onNew(action[1])}>+ {action[0]}</button>}
        <div className="user-pill">
          <span className="avatar" style={{width:30,height:30,fontSize:11}}>{(user?.firstName?.[0] || "U").toUpperCase()}</span>
          <span className="user-name">{user?.firstName} {user?.lastName}</span>
          <span className={`role-badge ${isAdmin ? "admin" : "student"}`}>{user?.role}</span>
        </div>
        <button className="btn" onClick={onLogout}>Deconnexion</button>
      </div>
    </header>
  );
}
