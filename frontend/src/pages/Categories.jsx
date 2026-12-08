import { useState } from "react";

export default function Categories({ categories, courses, onEdit, onDelete }) {
  const [confirmId, setConfirmId] = useState(null);

  const confirmDelete = () => { onDelete(confirmId); setConfirmId(null); };

  return (
    <>
      <div className="page-head"><h1>Categories</h1><p>Organisez le catalogue par domaine.</p></div>
      <div className="panel">
        {confirmId && (
          <div className="confirm-box">
            <span>Etes-vous sur de vouloir supprimer cette categorie ? (les cours lies peuvent bloquer la suppression)</span>
            <div className="confirm-actions">
              <button className="btn danger" onClick={confirmDelete}>Oui</button>
              <button className="btn" onClick={() => setConfirmId(null)}>Non</button>
            </div>
          </div>
        )}
        {categories.length === 0 ? <div className="empty">Aucune categorie. Creez la premiere.</div> : (
          <table><thead><tr><th>Nom</th><th>Description</th><th className="num">Cours</th><th></th></tr></thead>
            <tbody>{categories.map(c => (
              <tr key={c.id}>
                <td className="strong">{c.name}</td>
                <td className="muted">{c.description}</td>
                <td className="num">{courses.filter(x => x.categoryName === c.name).length}</td>
                <td className="num">
                  <button className="icon-btn" title="Modifier" onClick={() => onEdit(c)}>✏️</button>
                  <button className="icon-btn" title="Supprimer" onClick={() => setConfirmId(c.id)}>🗑️</button>
                </td>
              </tr>
            ))}</tbody></table>
        )}
      </div>
    </>
  );
}
