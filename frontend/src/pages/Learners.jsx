import { useState } from "react";

export default function Learners({ learners, onEdit, onDelete }) {
  const [confirmId, setConfirmId] = useState(null);

  const confirmDelete = () => { onDelete(confirmId); setConfirmId(null); };

  return (
    <>
      <div className="page-head"><h1>Apprenants</h1><p>Gerez les comptes des apprenants.</p></div>
      <div className="panel">
        {confirmId && (
          <div className="confirm-box">
            <span>Etes-vous sur de vouloir supprimer cet apprenant ?</span>
            <div className="confirm-actions">
              <button className="btn danger" onClick={confirmDelete}>Oui</button>
              <button className="btn" onClick={() => setConfirmId(null)}>Non</button>
            </div>
          </div>
        )}
        {learners.length === 0 ? <div className="empty">Aucun apprenant. Ajoutez le premier.</div> : (
          <table><thead><tr><th>Apprenant</th><th>E-mail</th><th></th></tr></thead>
            <tbody>{learners.map(l => (
              <tr key={l.id}>
                <td><div className="person"><span className="avatar">{(l.firstName || "?")[0]}{(l.lastName || "")[0]}</span><span className="strong">{l.firstName} {l.lastName}</span></div></td>
                <td className="muted">{l.email}</td>
                <td className="num">
                  <button className="icon-btn" title="Modifier" onClick={() => onEdit(l)}>✏️</button>
                  <button className="icon-btn" title="Supprimer" onClick={() => setConfirmId(l.id)}>🗑️</button>
                </td>
              </tr>
            ))}</tbody></table>
        )}
      </div>
    </>
  );
}
