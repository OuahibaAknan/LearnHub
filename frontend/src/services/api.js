const API = "http://localhost:8080/api";
const json = (body, method = "POST") => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export const api = {
  getCourses: () => fetch(`${API}/courses`).then(r => r.json()),
  searchCourses: (params) => fetch(`${API}/courses/search?${params}`).then(r => r.json()),
  createCourse: (body) => fetch(`${API}/courses`, json(body)),
  getCategories: () => fetch(`${API}/categories`).then(r => r.json()),
  createCategory: (body) => fetch(`${API}/categories`, json(body)),
  getLearners: () => fetch(`${API}/learners`).then(r => r.json()),
  createLearner: (body) => fetch(`${API}/learners`, json(body)),
  createEnrollment: (body) => fetch(`${API}/enrollments`, json(body)),
  updateProgress: (id, body) => fetch(`${API}/enrollments/${id}/progress`, json(body, "PUT")),
};