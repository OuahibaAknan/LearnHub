export default function Learners({ learners }) {
  return (
    <>
      <div className="page-head"><h1>Apprenants</h1><p>Gérez les comptes des apprenants.</p></div>
      <div className="panel">
        {learners.length === 0 ? <div className="empty">Aucun apprenant. Ajoutez le premier.</div> : (
          <table><thead><tr><th>Apprenant</th><th>E-mail</th></tr></thead>
            <tbody>{learners.map(l => <tr key={l.id}><td><div className="person"><span className="avatar">{(l.firstName || "?")[0]}{(l.lastName || "")[0]}</span><span className="strong">{l.firstName} {l.lastName}</span></div></td><td className="muted">{l.email}</td></tr>)}</tbody></table>
        )}
      </div>
    </>
  );
}