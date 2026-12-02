import { useEffect, useState } from "react";

const API = "http://localhost:8080/api";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [learners, setLearners] = useState([]);
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("");
  const [page, setPage] = useState("courses");

  const loadCourses = async () => {
    const r = await fetch(`${API}/courses`);
    setCourses(await r.json());
  };
  const loadCategories = async () => {
    const r = await fetch(`${API}/categories`);
    setCategories(await r.json());
  };
  const loadLearners = async () => {
    const r = await fetch(`${API}/learners`);
    setLearners(await r.json());
  };

  const search = async () => {
    let url = `${API}/courses/search?`;
    if (title) url += `title=${title}&`;
    if (level) url += `level=${level}`;
    const r = await fetch(url);
    setCourses(await r.json());
  };

  useEffect(() => { loadCourses(); loadCategories(); loadLearners(); }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial", background: "#f4f4f4", minHeight: "100vh" }}>
      <h1>LearnHub</h1>
      <button onClick={() => setPage("courses")}>Cours</button>
      <button onClick={() => setPage("categories")}>Catégories</button>
      <button onClick={() => setPage("learners")}>Apprenants</button>

      {page === "courses" && (
        <div>
          <h2>Cours</h2>
          <input placeholder="Rechercher titre" value={title} onChange={e => setTitle(e.target.value)} />
          <select value={level} onChange={e => setLevel(e.target.value)}>
            <option value="">Tous niveaux</option>
            <option value="DEBUTANT">DEBUTANT</option>
            <option value="INTERMEDIAIRE">INTERMEDIAIRE</option>
            <option value="AVANCE">AVANCE</option>
          </select>
          <button onClick={search}>Rechercher</button>
          <button onClick={loadCourses}>Tous</button>
          {courses.map(c => (
            <div key={c.id} style={{ background: "#fff", padding: 15, margin: 10, borderRadius: 8 }}>
              <b>{c.title}</b> - {c.level} - {c.durationHours}h<br />
              {c.description}<br />Catégorie: {c.categoryName}
            </div>
          ))}
        </div>
      )}

      {page === "categories" && (
        <div>
          <h2>Catégories</h2>
          {categories.map(cat => (
            <div key={cat.id} style={{ background: "#fff", padding: 15, margin: 10, borderRadius: 8 }}>
              <b>{cat.name}</b><br />{cat.description}
            </div>
          ))}
        </div>
      )}

      {page === "learners" && (
        <div>
          <h2>Apprenants</h2>
          {learners.map(l => (
            <div key={l.id} style={{ background: "#fff", padding: 15, margin: 10, borderRadius: 8 }}>
              <b>{l.firstName} {l.lastName}</b><br />{l.email}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}