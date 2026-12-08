import Field from "../components/Field";
export default function Enrollments({ courses, learners, enroll, setEnroll, progress, setProgress, addEnroll, updateProgress }) {
  return (
    <>
      <div className="page-head"><h1>Inscriptions</h1><p>Inscrivez un apprenant et suivez sa progression.</p></div>
      <div className="cols">
        <div className="panel pad">
          <h2>Inscrire un apprenant</h2>
          <Field label="Cours"><select value={enroll.courseId} onChange={e => setEnroll({ ...enroll, courseId: parseInt(e.target.value) || "" })}><option value="">Sélectionner un cours</option>{courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></Field>
          <Field label="Apprenant"><select value={enroll.learnerId} onChange={e => setEnroll({ ...enroll, learnerId: parseInt(e.target.value) || "" })}><option value="">Sélectionner un apprenant</option>{learners.map(l => <option key={l.id} value={l.id}>{l.firstName} {l.lastName}</option>)}</select></Field>
          <button className="btn primary" disabled={!enroll.courseId || !enroll.learnerId} onClick={addEnroll}>Inscrire</button>
        </div>
        <div className="panel pad">
          <h2>Mettre à jour la progression</h2>
          <Field label="N° d'inscription"><input type="number" value={progress.id} onChange={e => setProgress({ ...progress, id: parseInt(e.target.value) || "" })} /></Field>
          <Field label={`Progression : ${progress.progress} %`}><input type="range" min="0" max="100" value={progress.progress} onChange={e => setProgress({ ...progress, progress: parseInt(e.target.value) })} /></Field>
          <button className="btn" disabled={!progress.id} onClick={updateProgress}>Enregistrer</button>
        </div>
      </div>
    </>
  );
}