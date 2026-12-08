import Bar from "../components/Bar";
const LEVELS = { DEBUTANT: "Débutant", INTERMEDIAIRE: "Intermédiaire", AVANCE: "Avancé" };
export default function Dashboard({ courses, categories, learners, setPage }) {
  const totalHours = courses.reduce((s, c) => s + (c.durationHours || 0), 0);
  const byLevel = Object.keys(LEVELS).map(k => [LEVELS[k], courses.filter(c => c.level === k).length]);
  const byCat = categories.map(c => [c.name, courses.filter(x => x.categoryName === c.name).length]);
  const maxLevel = Math.max(1, ...byLevel.map(x => x[1]));
  const maxCat = Math.max(1, ...byCat.map(x => x[1]));
  return (
    <>
      <div className="page-head">
        <h1>Bienvenue sur <span>LearnHub Premium</span></h1>
        <p>Apprends plus vite. Progresse plus loin. Réussis plus fort.</p>
      </div>

      <div className="hero-banner">
        <div>
          <h2>🚀 Continue ton apprentissage</h2>
          <p>Tu as {courses.length} cours qui t'attendent. Commence maintenant.</p>
        </div>
        <button className="btn primary" onClick={() => setPage("courses")}>Explorer les cours →</button>
      </div>

      <section className="kpis four">
        <div><span>📚 Cours</span><strong>{courses.length}</strong><small>↗ +12% ce mois</small></div>
        <div><span>⏱ Heures</span><strong>{totalHours}h</strong><small>↗ +8% ce mois</small></div>
        <div><span>📂 Catégories</span><strong>{categories.length}</strong><small>↗ +2 nouvelles</small></div>
        <div><span>👥 Apprenants</span><strong>{learners.length}</strong><small>↗ +18% ce mois</small></div>
      </section>

      <div className="cols">
        <div className="panel pad"><h2>Cours par niveau</h2>{byLevel.map(([l, v]) => <Bar key={l} label={l} value={v} max={maxLevel} />)}</div>
        <div className="panel pad"><h2>Cours par catégorie</h2>{byCat.length ? byCat.map(([l, v]) => <Bar key={l} label={l} value={v} max={maxCat} />) : <div className="empty">Aucune catégorie.</div>}</div>
      </div>

      <div className="cols">
        <div className="panel">
          <div className="panel-head"><h2>Derniers cours</h2><button className="link" onClick={() => setPage("courses")}>Tout voir →</button></div>
          {courses.length === 0 ? <div className="empty">Aucun cours publié.</div> : <table><tbody>{[...courses].reverse().slice(0, 5).map(c => <tr key={c.id}><td><div className="strong">{c.title}</div><div className="muted">{c.categoryName}</div></td><td><span className={`tag ${c.level}`}>{LEVELS[c.level]}</span></td><td className="num">{c.durationHours} h</td></tr>)}</tbody></table>}
        </div>
        <div className="panel">
          <div className="panel-head"><h2>Derniers apprenants</h2><button className="link" onClick={() => setPage("learners")}>Tout voir →</button></div>
          {learners.length === 0 ? <div className="empty">Aucun apprenant inscrit.</div> : <table><tbody>{[...learners].reverse().slice(0, 5).map(l => <tr key={l.id}><td><div className="person"><span className="avatar">{(l.firstName || "?")[0]}{(l.lastName || "")[0]}</span><div><div className="strong">{l.firstName} {l.lastName}</div><div className="muted">{l.email}</div></div></div></td></tr>)}</tbody></table>}
        </div>
      </div>
    </>
  );
}