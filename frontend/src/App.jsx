import { useEffect, useState } from "react";
import "./App.css";
import { api } from "./services/api";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Drawer from "./components/Drawer";
import Field from "./components/Field";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Categories from "./pages/Categories";
import Learners from "./pages/Learners";
import Enrollments from "./pages/Enrollments";

const LEVELS = { DEBUTANT: "Débutant", INTERMEDIAIRE: "Intermédiaire", AVANCE: "Avancé" };

export default function App() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [learners, setLearners] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [drawer, setDrawer] = useState(null);
  const [toast, setToast] = useState(null);
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("");
  const emptyCourse = { title: "", description: "", durationHours: 1, level: "DEBUTANT", categoryId: "" };
  const [newCourse, setNewCourse] = useState(emptyCourse);
  const [newCategory, setNewCategory] = useState({ name: "", description: "" });
  const [newLearner, setNewLearner] = useState({ firstName: "", lastName: "", email: "" });
  const [enroll, setEnroll] = useState({ courseId: "", learnerId: "" });
  const [progress, setProgress] = useState({ id: "", progress: 0 });

  const notify = (message, error = false) => { setToast({ message, error }); setTimeout(() => setToast(null), 3500); };
  const loadCourses = async () => setCourses(await api.getCourses());
  const loadCategories = async () => {
    const data = await api.getCategories();
    setCategories(data);
    setNewCourse(p => (p.categoryId || !data.length ? p : { ...p, categoryId: data[0].id }));
  };
  const loadLearners = async () => setLearners(await api.getLearners());
  const search = async () => {
    const p = new URLSearchParams();
    if (title) p.set("title", title);
    if (level) p.set("level", level);
    setCourses(await api.searchCourses(p));
  };
  const reset = () => { setTitle(""); setLevel(""); loadCourses(); };
  const send = async (promise, onOk, okMsg) => {
    try {
      const r = await promise;
      if (!r.ok) return notify("Échec : " + (await r.text()), true);
      onOk?.(); notify(okMsg);
    } catch { notify("Serveur injoignable.", true); }
  };

  const addCourse = () => send(api.createCourse(newCourse), () => { loadCourses(); setNewCourse({ ...emptyCourse, categoryId: newCourse.categoryId }); setDrawer(null); }, "Cours publié.");
  const addCategory = () => send(api.createCategory(newCategory), () => { loadCategories(); setNewCategory({ name: "", description: "" }); setDrawer(null); }, "Catégorie créée.");
  const addLearner = () => send(api.createLearner(newLearner), () => { loadLearners(); setNewLearner({ firstName: "", lastName: "", email: "" }); setDrawer(null); }, "Apprenant ajouté.");
  const addEnroll = () => send(api.createEnrollment(enroll), null, "Inscription enregistrée.");
  const updateProgress = () => send(api.updateProgress(progress.id, { progress: progress.progress, status: "EN_COURS" }), null, "Progression mise à jour.");

  useEffect(() => { loadCourses(); loadCategories(); loadLearners(); }, []);
  const levelOptions = Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v}</option>);

  return (
    <div className="shell">
      <Sidebar page={page} setPage={setPage} />
      <div className="content">
        <Topbar page={page} onNew={setDrawer} />
        <main className="main">
          {page === "dashboard" && <Dashboard courses={courses} categories={categories} learners={learners} setPage={setPage} />}
          {page === "courses" && <Courses courses={courses} title={title} setTitle={setTitle} level={level} setLevel={setLevel} search={search} reset={reset} />}
          {page === "categories" && <Categories categories={categories} courses={courses} />}
          {page === "learners" && <Learners learners={learners} />}
          {page === "enroll" && <Enrollments courses={courses} learners={learners} enroll={enroll} setEnroll={setEnroll} progress={progress} setProgress={setProgress} addEnroll={addEnroll} updateProgress={updateProgress} />}
        </main>
      </div>

      {drawer === "course" && (
        <Drawer title="Nouveau cours" onClose={() => setDrawer(null)}>
          <Field label="Titre"><input value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} /></Field>
          <Field label="Description"><textarea rows={4} value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} /></Field>
          <Field label="Durée (heures)"><input type="number" min="1" value={newCourse.durationHours} onChange={e => setNewCourse({ ...newCourse, durationHours: parseInt(e.target.value) || 1 })} /></Field>
          <Field label="Niveau"><select value={newCourse.level} onChange={e => setNewCourse({ ...newCourse, level: e.target.value })}>{levelOptions}</select></Field>
          <Field label="Catégorie"><select value={newCourse.categoryId} onChange={e => setNewCourse({ ...newCourse, categoryId: parseInt(e.target.value) })}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addCourse}>Publier le cours</button></div>
        </Drawer>
      )}
      {drawer === "category" && (
        <Drawer title="Nouvelle catégorie" onClose={() => setDrawer(null)}>
          <Field label="Nom"><input placeholder="Ex. Java" value={newCategory.name} onChange={e => setNewCategory({ ...newCategory, name: e.target.value })} /></Field>
          <Field label="Description"><textarea rows={4} value={newCategory.description} onChange={e => setNewCategory({ ...newCategory, description: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addCategory}>Créer la catégorie</button></div>
        </Drawer>
      )}
      {drawer === "learner" && (
        <Drawer title="Nouvel apprenant" onClose={() => setDrawer(null)}>
          <Field label="Prénom"><input value={newLearner.firstName} onChange={e => setNewLearner({ ...newLearner, firstName: e.target.value })} /></Field>
          <Field label="Nom"><input value={newLearner.lastName} onChange={e => setNewLearner({ ...newLearner, lastName: e.target.value })} /></Field>
          <Field label="E-mail"><input type="email" value={newLearner.email} onChange={e => setNewLearner({ ...newLearner, email: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addLearner}>Ajouter l'apprenant</button></div>
        </Drawer>
      )}
      {toast && <div className={`toast ${toast.error ? "error" : ""}`}>{toast.message}</div>}
    </div>
  );
}