const LEVELS = { DEBUTANT: "Débutant", INTERMEDIAIRE: "Intermédiaire", AVANCE: "Avancé" };
export default function Courses({ courses, title, setTitle, level, setLevel, search, reset }) {
  return (
    <>
      <div className="page-head"><h1>Cours</h1><p>{courses.length} cours dans le catalogue.</p></div>
      <div className="panel">
        <div className="toolbar">
          <input placeholder="Rechercher par titre" value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} />
          <select value={level} onChange={e => setLevel(e.target.value)}><option value="">Tous les niveaux</option>{Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <button className="btn primary" onClick={search}>Rechercher</button>
          <button className="btn" onClick={reset}>Réinitialiser</button>
        </div>
        {courses.length === 0 ? <div className="empty">Aucun cours ne correspond à votre recherche.</div> : (
          <div className="table-wrap"><table><thead><tr><th>Cours</th><th>Catégorie</th><th>Niveau</th><th className="num">Durée</th></tr></thead>
            <tbody>{courses.map(c => <tr key={c.id}><td><div className="strong">{c.title}</div><div className="muted clamp">{c.description}</div></td><td>{c.categoryName}</td><td><span className={`tag ${c.level}`}>{LEVELS[c.level] || c.level}</span></td><td className="num">{c.durationHours} h</td></tr>)}</tbody></table></div>
        )}
      </div>
    </>
  );
}