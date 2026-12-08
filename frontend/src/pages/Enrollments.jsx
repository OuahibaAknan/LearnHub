import { useState } from "react";
import Field from "../components/Field";

const STATUS = { EN_COURS: "En cours", TERMINE: "Termine", ABANDONNE: "Abandonne" };

export default function Enrollments({ courses, learners, enrollments = [], enroll, setEnroll, progress, setProgress, addEnroll, updateProgress, removeEnrollment, isAdmin, currentUser }) {
  // id de l'inscription qu'on veut supprimer (null = pas de confirmation affichee)
  const [confirmId, setConfirmId] = useState(null);

  const askDelete = (id) => setConfirmId(id);
  const cancelDelete = () => setConfirmId(null);
  const confirmDelete = () => {
    removeEnrollment(confirmId); // appelle le backend puis recharge la liste
    setConfirmId(null);
  };

  return (
    <>
      <div className="page-head">
        <h1>{isAdmin ? "Inscriptions" : "Mes inscriptions"}</h1>
        <p>{isAdmin ? "Inscrivez un apprenant et suivez sa progression." : "Consultez vos inscriptions et votre progression."}</p>
      </div>

      {/* Les formulaires d'inscription / mise a jour sont reserves a l'admin */}
      {isAdmin && (
        <div className="cols">
          <div className="panel pad">
            <h2>Inscrire un apprenant</h2>
            <Field label="Cours"><select value={enroll.courseId} onChange={e => setEnroll({ ...enroll, courseId: parseInt(e.target.value) || "" })}><option value="">Selectionner un cours</option>{courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></Field>
            <Field label="Apprenant"><select value={enroll.learnerId} onChange={e => setEnroll({ ...enroll, learnerId: parseInt(e.target.value) || "" })}><option value="">Selectionner un apprenant</option>{learners.map(l => <option key={l.id} value={l.id}>{l.firstName} {l.lastName}</option>)}</select></Field>
            <button className="btn primary" disabled={!enroll.courseId || !enroll.learnerId} onClick={addEnroll}>Inscrire</button>
          </div>
          <div className="panel pad">
            <h2>Mettre a jour la progression</h2>
            <Field label="N° d'inscription"><input type="number" value={progress.id} onChange={e => setProgress({ ...progress, id: parseInt(e.target.value) || "" })} /></Field>
            <Field label={`Progression : ${progress.progress} %`}><input type="range" min="0" max="100" value={progress.progress} onChange={e => setProgress({ ...progress, progress: parseInt(e.target.value) })} /></Field>
            <button className="btn" disabled={!progress.id} onClick={updateProgress}>Enregistrer</button>
          </div>
        </div>
      )}

      {/* Liste des inscriptions (rechargee apres un ajout / suppression) */}
      <div className="panel" style={{ marginTop: 16 }}>
        <div className="panel-head"><h2>{isAdmin ? "Liste des inscriptions" : "Mes inscriptions"}</h2></div>

        {/* Confirmation de suppression affichee dans la page (pas de window.confirm) */}
        {isAdmin && confirmId && (
          <div className="confirm-box">
            <span>Etes-vous sur de vouloir supprimer l'inscription n°{confirmId} ?</span>
            <div className="confirm-actions">
              <button className="btn danger" onClick={confirmDelete}>Oui</button>
              <button className="btn" onClick={cancelDelete}>Non</button>
            </div>
          </div>
        )}

        {enrollments.length === 0 ? <div className="empty">{isAdmin ? "Aucune inscription pour le moment." : "Vous n'etes inscrit a aucun cours pour le moment."}</div> : (
          <div className="table-wrap"><table>
            <thead><tr><th>N°</th><th>Cours</th><th>Apprenant</th><th>Progression</th><th>Statut</th>{isAdmin && <th></th>}</tr></thead>
            <tbody>{enrollments.map(e => (
              <tr key={e.id}>
                <td className="num">{e.id}</td>
                <td className="strong">{e.courseTitle}</td>
                <td>{e.learnerName}</td>
                <td className="num">{e.progress} %</td>
                <td><span className={`tag ${e.status === "TERMINE" ? "DEBUTANT" : e.status === "ABANDONNE" ? "AVANCE" : "INTERMEDIAIRE"}`}>{STATUS[e.status] || e.status}</span></td>
                {isAdmin && (
                  <td className="num">
                    <button className="icon-btn" title="Supprimer l'inscription" onClick={() => askDelete(e.id)}>🗑️</button>
                  </td>
                )}
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
    </>
  );
}
