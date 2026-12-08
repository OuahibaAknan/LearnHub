// En dev, Vite proxie /api vers http://localhost:8080 (voir vite.config.js) => pas de CORS.
// On garde l'URL complete en fallback si besoin (ex: build servi autrement).
const API = import.meta.env.VITE_API_URL || "/api";
const json = (body, method = "POST") => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export const api = {
  getCourses: () => fetch(`${API}/courses`).then(r => r.json()),
  searchCourses: (params) => fetch(`${API}/courses/search?${params}`).then(r => r.json()),
  createCourse: (body) => fetch(`${API}/courses`, json(body)),
  getCategories: () => fetch(`${API}/categories`).then(r => r.json()),
  createCategory: (body) => fetch(`${API}/categories`, json(body)),
  updateCategory: (id, body) => fetch(`${API}/categories/${id}`, json(body, "PUT")),
  deleteCategory: (id) => fetch(`${API}/categories/${id}`, { method: "DELETE" }),
  getLearners: () => fetch(`${API}/learners`).then(r => r.json()),
  createLearner: (body) => fetch(`${API}/learners`, json(body)),
  updateLearner: (id, body) => fetch(`${API}/learners/${id}`, json(body, "PUT")),
  deleteLearner: (id) => fetch(`${API}/learners/${id}`, { method: "DELETE" }),
  getEnrollments: () => fetch(`${API}/enrollments`).then(r => r.json()),
  createEnrollment: (body) => fetch(`${API}/enrollments`, json(body)),
  updateProgress: (id, body) => fetch(`${API}/enrollments/${id}/progress`, json(body, "PUT")),
  deleteEnrollment: (id) => fetch(`${API}/enrollments/${id}`, { method: "DELETE" }),
  // Auth
  login: (body) => fetch(`${API}/auth/login`, json(body)),
  register: (body) => fetch(`${API}/auth/register`, json(body)),
};
