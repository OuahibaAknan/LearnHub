export default function Categories({ categories, courses }) {
  return (
    <>
      <div className="page-head"><h1>Catégories</h1><p>Organisez le catalogue par domaine.</p></div>
      <div className="panel">
        {categories.length === 0 ? <div className="empty">Aucune catégorie. Créez la première.</div> : (
          <table><thead><tr><th>Nom</th><th>Description</th><th className="num">Cours</th></tr></thead>
            <tbody>{categories.map(c => <tr key={c.id}><td className="strong">{c.name}</td><td className="muted">{c.description}</td><td className="num">{courses.filter(x => x.categoryName === c.name).length}</td></tr>)}</tbody></table>
        )}
      </div>
    </>
  );
}