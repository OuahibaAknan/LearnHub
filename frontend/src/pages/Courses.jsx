const LEVELS = { DEBUTANT: "Debutant", INTERMEDIAIRE: "Intermediaire", AVANCE: "Avance" };

// Couleur d'icone par categorie (Informatique bleu, Langues vert, Design rose, Business orange)
const CAT_COLORS = {
  "Informatique": "#3b82f6",
  "Langues": "#22c55e",
  "Design": "#ec4899",
  "Business": "#f97316",
};
const catColor = (name) => CAT_COLORS[name] || "#8b5cf6";

// Petite icone "livre" en SVG (couleur selon la categorie)
function BookIcon({ color }) {
  return (
    <svg className="book-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5C4 4.67 4.67 4 5.5 4H18c.55 0 1 .45 1 1v11.5c0 .28-.22.5-.5.5H6.5A2.5 2.5 0 0 0 4 19.5v-14Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.5"/>
      <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H19" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7.5 7.5h6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Courses({ courses, title, setTitle, level, setLevel, search, reset }) {
  return (
    <>
      <div className="page-head"><h1>Cours</h1><p>{courses.length} cours dans le catalogue.</p></div>
      <div className="panel">
        <div className="toolbar">
          <input placeholder="Rechercher par titre" value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} />
          <select value={level} onChange={e => setLevel(e.target.value)}><option value="">Tous les niveaux</option>{Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <button className="btn primary" onClick={search}>Rechercher</button>
          <button className="btn" onClick={reset}>Reinitialiser</button>
        </div>
        {courses.length === 0 ? <div className="empty">Aucun cours ne correspond a votre recherche.</div> : (
          <div className="table-wrap"><table><thead><tr><th>Cours</th><th>Categorie</th><th>Niveau</th><th className="num">Duree</th></tr></thead>
            <tbody>{courses.map(c => (
              <tr key={c.id}>
                <td><div className="strong">{c.title}</div><div className="muted clamp">{c.description}</div></td>
                <td>
                  <span className="cat-pill">
                    <BookIcon color={catColor(c.categoryName)} />
                    <span>{c.categoryName}</span>
                  </span>
                </td>
                <td><span className={`tag ${c.level}`}>{LEVELS[c.level] || c.level}</span></td>
                <td className="num">{c.durationHours} h</td>
              </tr>
            ))}</tbody></table></div>
        )}
      </div>
    </>
  );
}
