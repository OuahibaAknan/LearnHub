import Icon from "./Icon";
export const NAV = [
  ["dashboard", "Tableau de bord"],
  ["courses", "Cours"],
  ["categories", "Categories"],
  ["learners", "Apprenants"],
  ["enroll", "Inscriptions"],
];

const LABELS_STUDENT = { dashboard: "Tableau de bord", courses: "Mes Cours", enroll: "Mes Inscriptions" };

export default function Sidebar({ page, setPage, isAdmin }) {
  // L'etudiant ne voit que Dashboard, Mes Cours, Mes Inscriptions
  const items = isAdmin ? NAV : NAV.filter(([id]) => ["dashboard", "courses", "enroll"].includes(id));

  return (
    <aside className="sidebar">
      <div className="brand"><span className="logo-mark">L</span>Learn<b>Hub</b></div>
      <div className="nav-group">Menu</div>
      <nav>
        {items.map(([id, text]) => (
          <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>
            <Icon name={id} />{!isAdmin && LABELS_STUDENT[id] ? LABELS_STUDENT[id] : text}
          </button>
        ))}
      </nav>
      <div className="side-user">
        <span className="avatar dark">{isAdmin ? "AD" : "ST"}</span>
        <div>
          <div className="strong" style={{fontSize:14}}>{isAdmin ? "Espace Admin" : "Espace Etudiant"}</div>
          <div className="muted-d">LearnHub</div>
        </div>
      </div>
    </aside>
  );
}
