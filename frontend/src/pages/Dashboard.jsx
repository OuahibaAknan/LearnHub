import Bar from "../components/Bar";
import Calendar from "../components/Calendar";
import booksStack from "../assets/books-stack.svg";

const LEVELS = { DEBUTANT: "Debutant", INTERMEDIAIRE: "Intermediaire", AVANCE: "Avance" };

export default function Dashboard({ courses, categories, learners, enrollments = [], setPage }) {
  const totalHours = courses.reduce((s, c) => s + (c.durationHours || 0), 0);
  const byLevel = Object.keys(LEVELS).map(k => [LEVELS[k], courses.filter(c => c.level === k).length]);
  const byCat = categories.map(c => [c.name, courses.filter(x => x.categoryName === c.name).length]);
  const maxLevel = Math.max(1, ...byLevel.map(x => x[1]));
  const maxCat = Math.max(1, ...byCat.map(x => x[1]));

  // Petites cartes "Classes" colorees (style Learnthru), basees sur les vrais cours
  const classColors = ["#6c8ef5", "#f59e6c", "#6ccfa0", "#b28af5", "#f5c56c", "#6cc8f5"];
  const classCards = courses.slice(0, 4);

  return (
    <>
      <div className="page-head">
        <h1>Bienvenue sur <span>LearnHub Premium</span></h1>
        <p>Apprends plus vite. Progresse plus loin. Reussis plus fort.</p>
      </div>

      {/* Bandeau de bienvenue (style Learnthru) avec image de livres a droite */}
      <div className="hero-banner">
        <div className="hero-text">
          <p className="hero-kicker">Bon retour 👋</p>
          <h2>Welcome back !</h2>
          <p>Tu as {courses.length} cours disponibles. Continue ton apprentissage.</p>
          <button className="btn primary" onClick={() => setPage("courses")}>Explorer les cours</button>
        </div>
        <div className="hero-art">
          <img src={booksStack} alt="Pile de livres colores" className="hero-illus" />
        </div>
      </div>

      {/* Stats (conservees) */}
      <section className="kpis four">
        <div><span>Cours</span><strong>{courses.length}</strong><small>au total</small></div>
        <div><span>Heures</span><strong>{totalHours}h</strong><small>de contenu</small></div>
        <div><span>Categories</span><strong>{categories.length}</strong><small>disponibles</small></div>
        <div><span>Apprenants</span><strong>{learners.length}</strong><small>inscrits</small></div>
      </section>

      {/* Zone principale : contenu a gauche + calendrier a droite */}
      <div className="dash-layout">
        <div className="dash-main">
          {/* Cartes "Classes" colorees */}
          <div className="panel pad">
            <div className="panel-head row">
              <h2>Your Classes</h2>
              <button className="link" onClick={() => setPage("courses")}>Tout voir</button>
            </div>
            <div className="class-cards">
              {classCards.map((c, i) => (
                <div key={c.id} className="class-card" style={{ background: classColors[i % classColors.length] }}>
                  <div className="class-card-level">{LEVELS[c.level] || c.level}</div>
                  <div className="class-card-title">{c.title}</div>
                  <div className="class-card-meta">{c.durationHours} h · {c.categoryName}</div>
                </div>
              ))}
              {classCards.length === 0 && <div className="empty">Aucun cours.</div>}
            </div>
          </div>

          <div className="cols">
            <div className="panel pad"><h2>Cours par niveau</h2>{byLevel.map(([l, v]) => <Bar key={l} label={l} value={v} max={maxLevel} />)}</div>
            <div className="panel pad"><h2>Cours par categorie</h2>{byCat.length ? byCat.map(([l, v]) => <Bar key={l} label={l} value={v} max={maxCat} />) : <div className="empty">Aucune categorie.</div>}</div>
          </div>

          <div className="cols">
            <div className="panel">
              <div className="panel-head"><h2>Derniers cours</h2><button className="link" onClick={() => setPage("courses")}>Tout voir</button></div>
              {courses.length === 0 ? <div className="empty">Aucun cours publie.</div> : <table><tbody>{[...courses].reverse().slice(0, 5).map(c => <tr key={c.id}><td><div className="strong">{c.title}</div><div className="muted">{c.categoryName}</div></td><td><span className={`tag ${c.level}`}>{LEVELS[c.level]}</span></td><td className="num">{c.durationHours} h</td></tr>)}</tbody></table>}
            </div>
            <div className="panel">
              <div className="panel-head"><h2>Derniers apprenants</h2><button className="link" onClick={() => setPage("learners")}>Tout voir</button></div>
              {learners.length === 0 ? <div className="empty">Aucun apprenant inscrit.</div> : <table><tbody>{[...learners].reverse().slice(0, 5).map(l => <tr key={l.id}><td><div className="person"><span className="avatar">{(l.firstName || "?")[0]}{(l.lastName || "")[0]}</span><div><div className="strong">{l.firstName} {l.lastName}</div><div className="muted">{l.email}</div></div></div></td></tr>)}</tbody></table>}
            </div>
          </div>
        </div>

        {/* Calendrier a droite (comme Learnthru) */}
        <div className="dash-side">
          <Calendar enrollments={enrollments} />
        </div>
      </div>
    </>
  );
}
