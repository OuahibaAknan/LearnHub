import { NAV } from "./Sidebar";
export default function Topbar({ page, onNew }) {
  const label = NAV.find(n => n[0] === page)?.[1];
  const action = { courses: ["Nouveau cours", "course"], categories: ["Nouvelle catégorie", "category"], learners: ["Nouvel apprenant", "learner"] }[page];
  return (
    <header className="topbar">
      <div className="crumbs">LearnHub <i>/</i> <b>{label}</b></div>
      {action && <button className="btn primary" onClick={() => onNew(action[1])}>+ {action[0]}</button>}
    </header>
  );
}