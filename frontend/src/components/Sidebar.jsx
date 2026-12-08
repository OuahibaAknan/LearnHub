import Icon from "./Icon";
export const NAV = [
  ["dashboard", "Tableau de bord"],
  ["courses", "Cours"],
  ["categories", "Catégories"],
  ["learners", "Apprenants"],
  ["enroll", "Inscriptions"],
];
export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="logo-mark">L</span>Learn<b>Hub</b></div>
      <div className="nav-group">Menu</div>
      <nav>
        {NAV.map(([id, text]) => (
          <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}><Icon name={id} />{text}</button>
        ))}
      </nav>
      <div className="side-user">
        <span className="avatar dark">AD</span>
        <div><div className="strong" style={{fontSize:14}}>Administrateur</div><div className="muted-d">admin@learnhub.com</div></div>
      </div>
    </aside>
  );
}