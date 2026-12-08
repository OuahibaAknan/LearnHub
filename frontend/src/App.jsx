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
import Login from "./pages/Login";

const LEVELS = { DEBUTANT: "Debutant", INTERMEDIAIRE: "Intermediaire", AVANCE: "Avance" };

export default function App() {
  // --- Auth : on relit l'utilisateur depuis localStorage (reste connecte apres F5) ---
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });
  const handleLogin = (u) => { localStorage.setItem("user", JSON.stringify(u)); setUser(u); setPage("dashboard"); };
  const handleLogout = () => { localStorage.removeItem("user"); setUser(null); };

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [learners, setLearners] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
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
  // Edition (null = creation, sinon objet en cours de modification)
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingLearner, setEditingLearner] = useState(null);
  // Theme clair/sombre : on lit le choix sauvegarde dans localStorage (ou "dark" par defaut)
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next); // on garde le choix apres F5
  };

  const notify = (message, error = false) => { setToast({ message, error }); setTimeout(() => setToast(null), 3500); };

  // Chargement des donnees. Important : on NE met PAS de toast ici.
  // Si le backend est eteint, on garde juste des listes vides.
  // Le toast "Serveur injoignable" est reserve aux vraies erreurs reseau (voir send()).
  const loadCourses = async () => { try { setCourses(await api.getCourses()); } catch { setCourses([]); } };
  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
      setNewCourse(p => (p.categoryId || !data.length ? p : { ...p, categoryId: data[0].id }));
    } catch { setCategories([]); }
  };
  const loadLearners = async () => { try { setLearners(await api.getLearners()); } catch { setLearners([]); } };
  const loadEnrollments = async () => { try { setEnrollments(await api.getEnrollments()); } catch { setEnrollments([]); } };

  // Recherche : on filtre cote frontend (pas d'appel a /api/courses/search fragile).
  const search = async () => {
    try {
      let data = await api.getCourses();
      if (title) data = data.filter(c => (c.title || "").toLowerCase().includes(title.toLowerCase()));
      if (level) data = data.filter(c => c.level === level);
      setCourses(data);
    } catch {
      notify("Serveur injoignable.", true);
    }
  };
  const reset = () => { setTitle(""); setLevel(""); loadCourses(); };

  // Envoi d'une action (POST/PUT/DELETE). On affiche le VRAI message du backend (400/409 = erreur metier).
  // "Serveur injoignable" seulement si fetch echoue (erreur reseau, backend eteint).
  const send = async (promise, onOk, okMsg) => {
    try {
      const r = await promise;
      if (!r.ok) {
        let msg = "";
        try {
          const text = await r.text();
          try { const j = JSON.parse(text); msg = j.message || j.error || text; }
          catch { msg = text; }
        } catch { msg = ""; }
        if (r.status === 409) return notify(msg || "Deja inscrit.", true);
        return notify(msg || "Erreur lors de l'operation.", true);
      }
      if (onOk) await onOk();
      notify(okMsg);
    } catch {
      notify("Serveur injoignable.", true);
    }
  };

  const addCourse = () => send(api.createCourse(newCourse), () => { loadCourses(); setNewCourse({ ...emptyCourse, categoryId: newCourse.categoryId }); setDrawer(null); }, "Cours publie.");
  const addCategory = () => send(api.createCategory(newCategory), () => { loadCategories(); setNewCategory({ name: "", description: "" }); setDrawer(null); }, "Categorie creee.");
  const addLearner = () => send(api.createLearner(newLearner), () => { loadLearners(); setNewLearner({ firstName: "", lastName: "", email: "" }); setDrawer(null); }, "Apprenant ajoute.");
  // Apres une inscription reussie, on recharge la liste des inscriptions
  const addEnroll = () => send(api.createEnrollment(enroll), () => { loadEnrollments(); }, "Inscription enregistree.");
  const updateProgress = () => send(api.updateProgress(progress.id, { progress: progress.progress, status: "EN_COURS" }), () => { loadEnrollments(); }, "Progression mise a jour.");
  // Supprimer une inscription (la confirmation est affichee dans la page Inscriptions)
  const removeEnrollment = (id) => {
    send(api.deleteEnrollment(id), () => { loadEnrollments(); }, "Inscription supprimee.");
  };

  // --- Categories : modifier / supprimer (admin) ---
  const openEditCategory = (c) => { setEditingCategory({ id: c.id, name: c.name, description: c.description || "" }); setDrawer("edit-category"); };
  const saveCategory = () => send(
    api.updateCategory(editingCategory.id, { name: editingCategory.name, description: editingCategory.description }),
    () => { loadCategories(); loadCourses(); setEditingCategory(null); setDrawer(null); },
    "Categorie modifiee."
  );
  const removeCategory = (id) => send(api.deleteCategory(id), () => { loadCategories(); loadCourses(); }, "Categorie supprimee.");

  // --- Apprenants : modifier / supprimer (admin) ---
  const openEditLearner = (l) => { setEditingLearner({ id: l.id, firstName: l.firstName, lastName: l.lastName, email: l.email }); setDrawer("edit-learner"); };
  const saveLearner = () => send(
    api.updateLearner(editingLearner.id, { firstName: editingLearner.firstName, lastName: editingLearner.lastName, email: editingLearner.email }),
    () => { loadLearners(); loadEnrollments(); setEditingLearner(null); setDrawer(null); },
    "Apprenant modifie."
  );
  const removeLearner = (id) => send(api.deleteLearner(id), () => { loadLearners(); loadEnrollments(); }, "Apprenant supprime.");

  // On charge les donnees seulement quand un user est connecte
  useEffect(() => { if (user) { loadCourses(); loadCategories(); loadLearners(); loadEnrollments(); } }, [user]);
  const levelOptions = Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v}</option>);

  // --- Pas connecte : on affiche seulement la page Login ---
  if (!user) {
    return <Login onLogin={handleLogin} theme={theme} toggleTheme={toggleTheme} />;
  }

  const isAdmin = user.role === "ADMIN";
  // Pour un STUDENT : on ne montre que ses inscriptions (filtre par email)
  const myEnrollments = isAdmin ? enrollments : enrollments.filter(e => (e.learnerEmail || "").toLowerCase() === (user.email || "").toLowerCase());
  // Inscriptions visibles dans le calendrier : les siennes si student, toutes si admin
  const calendarEnrollments = myEnrollments;

  return (
    <div className={theme === "dark" ? "shell dark" : "shell light"}>
      <Sidebar page={page} setPage={setPage} isAdmin={isAdmin} />
      <div className="content">
        <Topbar page={page} onNew={setDrawer} theme={theme} toggleTheme={toggleTheme} user={user} onLogout={handleLogout} isAdmin={isAdmin} />
        <main className="main">
          {page === "dashboard" && <Dashboard courses={courses} categories={categories} learners={learners} enrollments={calendarEnrollments} setPage={setPage} isAdmin={isAdmin} />}
          {page === "courses" && <Courses courses={courses} title={title} setTitle={setTitle} level={level} setLevel={setLevel} search={search} reset={reset} />}
          {isAdmin && page === "categories" && <Categories categories={categories} courses={courses} onEdit={openEditCategory} onDelete={removeCategory} />}
          {isAdmin && page === "learners" && <Learners learners={learners} onEdit={openEditLearner} onDelete={removeLearner} />}
          {page === "enroll" && <Enrollments courses={courses} learners={learners} enrollments={myEnrollments} enroll={enroll} setEnroll={setEnroll} progress={progress} setProgress={setProgress} addEnroll={addEnroll} updateProgress={updateProgress} removeEnrollment={removeEnrollment} isAdmin={isAdmin} currentUser={user} />}
        </main>
      </div>

      {drawer === "course" && isAdmin && (
        <Drawer title="Nouveau cours" onClose={() => setDrawer(null)}>
          <Field label="Titre"><input value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} /></Field>
          <Field label="Description"><textarea rows={4} value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} /></Field>
          <Field label="Duree (heures)"><input type="number" min="1" value={newCourse.durationHours} onChange={e => setNewCourse({ ...newCourse, durationHours: parseInt(e.target.value) || 1 })} /></Field>
          <Field label="Niveau"><select value={newCourse.level} onChange={e => setNewCourse({ ...newCourse, level: e.target.value })}>{levelOptions}</select></Field>
          <Field label="Categorie"><select value={newCourse.categoryId} onChange={e => setNewCourse({ ...newCourse, categoryId: parseInt(e.target.value) })}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addCourse}>Publier le cours</button></div>
        </Drawer>
      )}
      {drawer === "category" && isAdmin && (
        <Drawer title="Nouvelle categorie" onClose={() => setDrawer(null)}>
          <Field label="Nom"><input placeholder="Ex. Java" value={newCategory.name} onChange={e => setNewCategory({ ...newCategory, name: e.target.value })} /></Field>
          <Field label="Description"><textarea rows={4} value={newCategory.description} onChange={e => setNewCategory({ ...newCategory, description: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addCategory}>Creer la categorie</button></div>
        </Drawer>
      )}
      {drawer === "learner" && isAdmin && (
        <Drawer title="Nouvel apprenant" onClose={() => setDrawer(null)}>
          <Field label="Prenom"><input value={newLearner.firstName} onChange={e => setNewLearner({ ...newLearner, firstName: e.target.value })} /></Field>
          <Field label="Nom"><input value={newLearner.lastName} onChange={e => setNewLearner({ ...newLearner, lastName: e.target.value })} /></Field>
          <Field label="E-mail"><input type="email" value={newLearner.email} onChange={e => setNewLearner({ ...newLearner, email: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => setDrawer(null)}>Annuler</button><button className="btn primary" onClick={addLearner}>Ajouter l'apprenant</button></div>
        </Drawer>
      )}
      {drawer === "edit-category" && isAdmin && editingCategory && (
        <Drawer title="Modifier la categorie" onClose={() => { setDrawer(null); setEditingCategory(null); }}>
          <Field label="Nom"><input value={editingCategory.name} onChange={e => setEditingCategory({ ...editingCategory, name: e.target.value })} /></Field>
          <Field label="Description"><textarea rows={4} value={editingCategory.description} onChange={e => setEditingCategory({ ...editingCategory, description: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => { setDrawer(null); setEditingCategory(null); }}>Annuler</button><button className="btn primary" onClick={saveCategory}>Enregistrer</button></div>
        </Drawer>
      )}
      {drawer === "edit-learner" && isAdmin && editingLearner && (
        <Drawer title="Modifier l'apprenant" onClose={() => { setDrawer(null); setEditingLearner(null); }}>
          <Field label="Prenom"><input value={editingLearner.firstName} onChange={e => setEditingLearner({ ...editingLearner, firstName: e.target.value })} /></Field>
          <Field label="Nom"><input value={editingLearner.lastName} onChange={e => setEditingLearner({ ...editingLearner, lastName: e.target.value })} /></Field>
          <Field label="E-mail"><input type="email" value={editingLearner.email} onChange={e => setEditingLearner({ ...editingLearner, email: e.target.value })} /></Field>
          <div className="drawer-foot"><button className="btn" onClick={() => { setDrawer(null); setEditingLearner(null); }}>Annuler</button><button className="btn primary" onClick={saveLearner}>Enregistrer</button></div>
        </Drawer>
      )}
      {toast && <div className={`toast ${toast.error ? "error" : ""}`}>{toast.message}</div>}
    </div>
  );
}
